import { useEffect, useCallback, useState, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useOfflineStatus } from './useOfflineStatus';

// Solicitar permiso para notificaciones
const requestNotificationPermission = async () => {
  if ('Notification' in window && Notification.permission === 'default') {
    await Notification.requestPermission();
  }
};

import {
  getPendingRequests,
  removePendingRequest,
  addPendingRequest,
  cleanOldPendingRequests,
  cleanExpiredCache,
  getStorageStats,
  initOfflineDB,
} from '@/utils/offlineStorage';
import { 
  getPendingOperations, 
  deleteOperation,
  markOperationSynced,
  OfflineOperation
} from '@/utils/offlineOperations';
import { supabase } from '@/integrations/supabase/client';

export const useOfflineSync = () => {
  const { isOnline, wasOffline } = useOfflineStatus();
  const queryClient = useQueryClient();
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState({ current: 0, total: 0 });
  const syncingRef = useRef(false);
  const lastSyncRef = useRef<number>(0);

  // Inicializar DB y solicitar permisos de notificación al montar
  useEffect(() => {
    initOfflineDB().catch(err => {
      console.error('Failed to init offline DB:', err);
    });
    requestNotificationPermission();
  }, []);

  // Sincronizar operaciones offline con Supabase
  const syncOfflineOperations = useCallback(async () => {
    const operations = await getPendingOperations();
    if (operations.length === 0) return 0;

    console.log(`📤 Syncing ${operations.length} offline operations...`);
    let successCount = 0;

    for (const op of operations) {
      try {
        const parsedData = typeof op.data === 'string' ? JSON.parse(op.data) : op.data;
        let result;

        switch (op.type) {
          case 'CREATE':
            result = await (supabase as any).from(op.table).insert(parsedData).select();
            break;
          case 'UPDATE':
            result = await (supabase as any).from(op.table).update(parsedData).eq('id', op.recordId).select();
            break;
          case 'DELETE':
            result = await (supabase as any).from(op.table).delete().eq('id', op.recordId);
            break;
        }

        if (result && !result.error) {
          await deleteOperation(op.id);
          successCount++;
          console.log(`✅ Synced ${op.type} on ${op.table}`);
        } else {
          console.error(`❌ Failed to sync ${op.type} on ${op.table}:`, result?.error);
        }
      } catch (error) {
        console.error(`❌ Error syncing operation ${op.id}:`, error);
      }
    }

    return successCount;
  }, []);

  // Sincronizar cuando vuelva la conexión
  const syncPendingRequests = useCallback(async () => {
    // Evitar múltiples sincronizaciones simultáneas
    if (!isOnline || isSyncing || syncingRef.current) return;
    
    // Evitar sincronizar si ya se hizo hace menos de 5 segundos
    const now = Date.now();
    if (now - lastSyncRef.current < 5000) {
      console.log('Sync skipped - too soon after last sync');
      return;
    }

    try {
      syncingRef.current = true;
      setIsSyncing(true);
      lastSyncRef.current = now;
      
      // Sincronizar operaciones offline primero
      const offlineSuccessCount = await syncOfflineOperations();
      
      // Luego sincronizar peticiones HTTP pendientes
      const pendingRequests = await getPendingRequests();
      const totalOperations = offlineSuccessCount + pendingRequests.length;

      if (totalOperations === 0) {
        console.log('No pending operations to sync');
        return;
      }

      console.log(`Syncing ${pendingRequests.length} pending requests...`);
      setSyncProgress({ current: offlineSuccessCount, total: totalOperations });

      let successCount = offlineSuccessCount;
      let failureCount = 0;

      for (let i = 0; i < pendingRequests.length; i++) {
        const request = pendingRequests[i];
        setSyncProgress({ current: successCount + i + 1, total: totalOperations });

        try {
          const response = await fetch(request.url, {
            method: request.method,
            headers: request.headers,
            body: request.body,
          });

          if (response.ok) {
            await removePendingRequest(request.id);
            successCount++;
            console.log(`✓ Synced request ${i + 1}/${pendingRequests.length}`);
          } else {
            failureCount++;
            console.error(`✗ Failed to sync request ${i + 1}/${pendingRequests.length}:`, response.status);
          }
        } catch (error) {
          failureCount++;
          console.error(`✗ Error syncing request ${i + 1}/${pendingRequests.length}:`, error);
        }
      }

      // Invalidar queries para refrescar datos
      if (successCount > 0) {
        await queryClient.invalidateQueries();
        toast.success(`Sincronizados ${successCount} cambios`, {
          id: 'sync-success',
        });
      }

      if (failureCount > 0) {
        toast.warning(`${failureCount} cambios no pudieron sincronizarse`, {
          id: 'sync-warning',
        });
      }
    } catch (error) {
      console.error('Sync failed:', error);
      toast.error('Error al sincronizar cambios pendientes', {
        id: 'sync-error',
      });
    } finally {
      syncingRef.current = false;
      setIsSyncing(false);
      setSyncProgress({ current: 0, total: 0 });
    }
  }, [isOnline, isSyncing, queryClient, syncOfflineOperations]);

  // Auto-sync cuando vuelva la conexión
  useEffect(() => {
    if (wasOffline && isOnline && !syncingRef.current) {
      console.log('Connection restored, syncing...');
      toast.info('Conexión restaurada, sincronizando...', {
        id: 'connection-restored',
        duration: 2000,
      });
      syncPendingRequests();
    }
  }, [wasOffline, isOnline, syncPendingRequests]);

  // Limpiar datos antiguos periódicamente
  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      if (isOnline) {
        cleanOldPendingRequests();
        cleanExpiredCache();
      }
    }, 1000 * 60 * 60); // Cada hora

    return () => clearInterval(cleanupInterval);
  }, [isOnline]);

  // Registrar Service Worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);

          // Escuchar mensajes del Service Worker
          navigator.serviceWorker.addEventListener('message', (event) => {
            if (event.data.type === 'SYNC_COMPLETE') {
              console.log('Background sync completed');
              syncPendingRequests();
            }
          });

          // Verificar actualizaciones
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  toast.info('Nueva versión disponible. Recarga la página para actualizar.');
                }
              });
            }
          });
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    }
  }, [syncPendingRequests]);

  // Función para agregar petición offline
  const queueOfflineRequest = useCallback(async (
    url: string,
    method: string,
    headers: Record<string, string>,
    body?: any
  ) => {
    try {
      await addPendingRequest({
        url,
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
      });

      toast.info('Cambio guardado localmente. Se sincronizará cuando vuelva la conexión.');

      // Registrar sync en segundo plano si está disponible
      if ('serviceWorker' in navigator && 'sync' in (window as any).registration) {
        const registration = await navigator.serviceWorker.ready;
        await (registration as any).sync.register('sync-pending-data');
      }
    } catch (error) {
      console.error('Failed to queue offline request:', error);
      toast.error('Error al guardar cambio localmente');
    }
  }, []);

  // Obtener estadísticas
  const [stats, setStats] = useState({ pendingCount: 0, oldestPending: null as Date | null });

  useEffect(() => {
    const updateStats = async () => {
      const storageStats = await getStorageStats();
      setStats(storageStats);
    };

    updateStats();
    const interval = setInterval(updateStats, 5000);

    return () => clearInterval(interval);
  }, []);

  return {
    isOnline,
    isSyncing,
    syncProgress,
    syncPendingRequests,
    queueOfflineRequest,
    stats,
  };
};
