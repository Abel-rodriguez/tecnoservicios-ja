import { useState, useEffect, useCallback } from 'react';
import { useOfflineSync } from './useOfflineSync';
import { useOfflineStatus } from './useOfflineStatus';
import {
  getPendingRequests,
  removePendingRequest,
  cleanOldPendingRequests,
  cleanExpiredCache,
  getStorageStats,
} from '@/utils/offlineStorage';
import { getDataSize, formatBytes, getCompressionRatio } from '@/utils/compression';
import { toast } from 'sonner';

export interface OfflineStats {
  pendingOperations: number;
  oldestPending: Date | null;
  storageUsed: number;
  compressionRatio: number;
  cacheSize: number;
  lastSync: Date | null;
}

export interface PendingOperation {
  id: string;
  url: string;
  method: string;
  timestamp: number;
  retryCount: number;
}

export const useOfflineManager = () => {
  const { isOnline, syncPendingRequests, isSyncing } = useOfflineSync();
  const { wasOffline } = useOfflineStatus();
  const [stats, setStats] = useState<OfflineStats>({
    pendingOperations: 0,
    oldestPending: null,
    storageUsed: 0,
    compressionRatio: 0,
    cacheSize: 0,
    lastSync: null,
  });
  const [pendingOps, setPendingOps] = useState<PendingOperation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar estadísticas
  const loadStats = useCallback(async () => {
    try {
      setIsLoading(true);
      const storageStats = await getStorageStats();
      const pending = await getPendingRequests();

      // Calcular tamaño de almacenamiento
      const storageUsed = getDataSize(pending);
      
      // Calcular ratio de compresión (simulado)
      const originalSize = JSON.stringify(pending).length;
      const compressedSize = storageUsed;
      const ratio = originalSize > 0 
        ? ((originalSize - compressedSize) / originalSize) * 100 
        : 0;

      setStats({
        pendingOperations: storageStats.pendingCount,
        oldestPending: storageStats.oldestPending,
        storageUsed,
        compressionRatio: Math.round(ratio),
        cacheSize: pending.length,
        lastSync: null, // Se puede obtener del localStorage si se guarda
      });

      setPendingOps(
        pending.map((req: any) => ({
          id: req.id,
          url: req.url,
          method: req.method,
          timestamp: req.timestamp,
          retryCount: req.retryCount || 0,
        }))
      );
    } catch (error) {
      console.error('Error loading offline stats:', error);
      toast.error('Error al cargar estadísticas offline');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Cargar estadísticas al montar y cada 5 segundos
  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 5000);
    return () => clearInterval(interval);
  }, [loadStats]);

  // Limpiar operación pendiente específica
  const clearPendingOperation = useCallback(async (id: string) => {
    try {
      await removePendingRequest(id);
      toast.success('Operación eliminada');
      await loadStats();
    } catch (error) {
      console.error('Error clearing operation:', error);
      toast.error('Error al eliminar operación');
    }
  }, [loadStats]);

  // Limpiar operaciones antiguas
  const clearOldOperations = useCallback(async () => {
    try {
      await cleanOldPendingRequests();
      toast.success('Operaciones antiguas eliminadas (7+ días)');
      await loadStats();
    } catch (error) {
      console.error('Error clearing old operations:', error);
      toast.error('Error al limpiar operaciones antiguas');
    }
  }, [loadStats]);

  // Limpiar cache expirado
  const clearExpiredCache = useCallback(async () => {
    try {
      await cleanExpiredCache();
      toast.success('Cache expirado eliminado');
      await loadStats();
    } catch (error) {
      console.error('Error clearing cache:', error);
      toast.error('Error al limpiar cache');
    }
  }, [loadStats]);

  // Limpiar todo
  const clearAll = useCallback(async () => {
    try {
      const pending = await getPendingRequests();
      for (const req of pending) {
        await removePendingRequest(req.id);
      }
      await cleanExpiredCache();
      toast.success('Todos los datos offline eliminados');
      await loadStats();
    } catch (error) {
      console.error('Error clearing all data:', error);
      toast.error('Error al limpiar todos los datos');
    }
  }, [loadStats]);

  // Sincronizar ahora
  const syncNow = useCallback(async () => {
    try {
      await syncPendingRequests();
      toast.success('Sincronización completada');
      await loadStats();
    } catch (error) {
      console.error('Error syncing:', error);
      toast.error('Error al sincronizar');
    }
  }, [syncPendingRequests, loadStats]);

  // Formatear bytes para mostrar
  const formatStorageSize = useCallback((bytes: number) => {
    return formatBytes(bytes);
  }, []);

  return {
    stats,
    pendingOps,
    isLoading,
    isOnline,
    isSyncing,
    wasOffline,
    clearPendingOperation,
    clearOldOperations,
    clearExpiredCache,
    clearAll,
    syncNow,
    formatStorageSize,
    refreshStats: loadStats,
  };
};
