import { useState, useCallback, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  ConflictData,
  ConflictResolutionStrategy,
  detectConflict,
  createDataSnapshot,
  resolveConflict,
  validateResolvedData,
} from '@/utils/conflictResolution';
import { getPendingOperations, markOperationSynced } from '@/utils/offlineOperations';

export const useConflictManager = () => {
  const queryClient = useQueryClient();
  const [conflicts, setConflicts] = useState<ConflictData[]>([]);
  const [currentConflict, setCurrentConflict] = useState<ConflictData | null>(null);
  const [isResolving, setIsResolving] = useState(false);

  // Detectar conflictos al comparar datos locales con servidor
  const detectConflicts = useCallback(async (
    table: string,
    localData: any[],
    serverData: any[]
  ): Promise<ConflictData[]> => {
    const detectedConflicts: ConflictData[] = [];

    for (const local of localData) {
      const server = serverData.find(s => s.id === local.id);
      
      if (server) {
        const localVersion = createDataSnapshot(local, local.version || 1);
        const serverVersion = createDataSnapshot(server, server.version || 1);

        if (detectConflict(localVersion, serverVersion)) {
          const conflict: ConflictData = {
            id: local.id,
            table,
            localVersion,
            serverVersion,
            conflictType: 'concurrent',
            detectedAt: Date.now(),
            resolved: false,
          };

          detectedConflicts.push(conflict);
          console.warn('🔥 Conflict detected:', conflict.id, 'in table:', table);
        }
      }
    }

    return detectedConflicts;
  }, []);

  // Escanear operaciones pendientes en busca de conflictos
  const scanForConflicts = useCallback(async () => {
    try {
      const operations = await getPendingOperations();
      
      for (const operation of operations) {
        // Aquí deberías hacer un fetch real del servidor para comparar
        // Por ahora, simulamos la detección
        console.log('Scanning operation for conflicts:', operation.id);
      }
    } catch (error) {
      console.error('Error scanning for conflicts:', error);
    }
  }, []);

  // Resolver conflicto con estrategia
  const resolveConflictWithStrategy = useCallback(async (
    conflict: ConflictData,
    strategy: ConflictResolutionStrategy,
    manualData?: any
  ) => {
    setIsResolving(true);

    try {
      // Resolver el conflicto
      const resolvedData = resolveConflict(conflict, strategy, manualData);

      // Validar datos resueltos
      if (!validateResolvedData(resolvedData, conflict.table)) {
        throw new Error('Los datos resueltos no son válidos');
      }

      // Marcar como resuelto
      const resolvedConflict: ConflictData = {
        ...conflict,
        resolved: true,
        resolution: {
          strategy,
          mergedData: resolvedData,
          resolvedAt: Date.now(),
          resolvedBy: strategy === 'manual' ? 'manual' : 'auto',
        },
      };

      // Actualizar lista de conflictos
      setConflicts(prev => 
        prev.map(c => c.id === conflict.id ? resolvedConflict : c)
      );

      // Aquí deberías enviar los datos resueltos al servidor
      console.log('✓ Conflict resolved:', resolvedConflict.id, 'with strategy:', strategy);

      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: [conflict.table] });

      toast.success(`Conflicto resuelto con estrategia: ${strategy}`, {
        description: `Tabla: ${conflict.table}, ID: ${conflict.id}`,
      });

      return resolvedData;
    } catch (error) {
      console.error('Error resolving conflict:', error);
      toast.error('Error al resolver conflicto');
      throw error;
    } finally {
      setIsResolving(false);
      setCurrentConflict(null);
    }
  }, [queryClient]);

  // Resolver todos los conflictos automáticamente
  const autoResolveAll = useCallback(async () => {
    const unresolvedConflicts = conflicts.filter(c => !c.resolved);
    
    if (unresolvedConflicts.length === 0) {
      toast.info('No hay conflictos por resolver');
      return;
    }

    toast.info(`Resolviendo ${unresolvedConflicts.length} conflictos automáticamente...`);

    let resolved = 0;
    let failed = 0;

    for (const conflict of unresolvedConflicts) {
      try {
        // Usar estrategia last-write-wins por defecto para auto-resolve
        await resolveConflictWithStrategy(conflict, 'last-write-wins');
        resolved++;
      } catch (error) {
        console.error('Failed to auto-resolve:', conflict.id, error);
        failed++;
      }
    }

    if (resolved > 0) {
      toast.success(`${resolved} conflictos resueltos automáticamente`);
    }
    
    if (failed > 0) {
      toast.warning(`${failed} conflictos requieren resolución manual`);
    }
  }, [conflicts, resolveConflictWithStrategy]);

  // Abrir modal de resolución para un conflicto específico
  const openConflictResolution = useCallback((conflict: ConflictData) => {
    setCurrentConflict(conflict);
  }, []);

  // Cerrar modal de resolución
  const closeConflictResolution = useCallback(() => {
    setCurrentConflict(null);
  }, []);

  // Obtener estadísticas de conflictos
  const getConflictStats = useCallback(() => {
    return {
      total: conflicts.length,
      unresolved: conflicts.filter(c => !c.resolved).length,
      resolved: conflicts.filter(c => c.resolved).length,
      byTable: conflicts.reduce((acc, conflict) => {
        acc[conflict.table] = (acc[conflict.table] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
    };
  }, [conflicts]);

  // Escanear periódicamente
  useEffect(() => {
    const interval = setInterval(() => {
      scanForConflicts();
    }, 30000); // Cada 30 segundos

    return () => clearInterval(interval);
  }, [scanForConflicts]);

  return {
    conflicts,
    currentConflict,
    isResolving,
    detectConflicts,
    resolveConflictWithStrategy,
    autoResolveAll,
    openConflictResolution,
    closeConflictResolution,
    getConflictStats,
    scanForConflicts,
  };
};
