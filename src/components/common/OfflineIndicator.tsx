import { useOfflineStatus } from '@/hooks/useOfflineStatus';
import { useOfflineSync } from '@/hooks/useOfflineSync';
import { useConflictManager } from '@/hooks/useConflictManager';
import { ConflictResolver } from './ConflictResolver';
import { WifiOff, Wifi, Cloud, CloudOff, RefreshCw, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export const OfflineIndicator = () => {
  const { isOnline, effectiveType, downlink } = useOfflineStatus();
  const { isSyncing, syncProgress, syncPendingRequests, stats } = useOfflineSync();
  const { 
    currentConflict, 
    resolveConflictWithStrategy, 
    closeConflictResolution,
    getConflictStats,
  } = useConflictManager();

  const conflictStats = getConflictStats();

  if (isOnline && stats.pendingCount === 0 && !isSyncing && conflictStats.unresolved === 0) {
    return null; // No mostrar nada si está online y no hay cambios pendientes ni conflictos
  }

  return (
    <TooltipProvider>
      <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-4">
        <div className="flex items-center gap-2 bg-background/95 backdrop-blur-sm border rounded-lg px-4 py-2 shadow-lg">
          {/* Estado de conexión */}
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center gap-2">
                {isOnline ? (
                  <Wifi className="h-4 w-4 text-primary animate-pulse" />
                ) : (
                  <WifiOff className="h-4 w-4 text-destructive animate-pulse" />
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <div className="text-sm">
                <p className="font-medium">
                  {isOnline ? 'En línea' : 'Sin conexión'}
                </p>
                {isOnline && effectiveType && (
                  <p className="text-muted-foreground">
                    {effectiveType} - {downlink ? `${downlink} Mbps` : 'N/A'}
                  </p>
                )}
              </div>
            </TooltipContent>
          </Tooltip>

          {/* Estado de sincronización */}
          {stats.pendingCount > 0 && (
            <>
              <div className="h-4 w-px bg-border" />
              <Tooltip>
                <TooltipTrigger>
                  <div className="flex items-center gap-2">
                    <CloudOff className="h-4 w-4 text-warning" />
                    <span className="text-sm font-medium">
                      {stats.pendingCount}
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="text-sm">
                    <p className="font-medium">
                      {stats.pendingCount} cambio{stats.pendingCount !== 1 ? 's' : ''} pendiente{stats.pendingCount !== 1 ? 's' : ''}
                    </p>
                    {stats.oldestPending && (
                      <p className="text-muted-foreground">
                        Desde: {stats.oldestPending.toLocaleString()}
                      </p>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            </>
          )}

          {/* Progreso de sincronización */}
          {isSyncing && (
            <>
              <div className="h-4 w-px bg-border" />
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-primary animate-spin" />
                <div className="min-w-[100px]">
                  <Progress 
                    value={(syncProgress.current / syncProgress.total) * 100} 
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {syncProgress.current} / {syncProgress.total}
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Botón de sincronización manual */}
          {isOnline && stats.pendingCount > 0 && !isSyncing && (
            <>
              <div className="h-4 w-px bg-border" />
              <Button
                size="sm"
                variant="ghost"
                onClick={syncPendingRequests}
                className="h-8 gap-2"
              >
                <Cloud className="h-4 w-4" />
                <span className="text-xs">Sincronizar</span>
              </Button>
            </>
          )}

          {/* Indicador de conflictos */}
          {conflictStats.unresolved > 0 && (
            <>
              <div className="h-4 w-px bg-border" />
              <Tooltip>
                <TooltipTrigger>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-destructive animate-pulse" />
                    <span className="text-sm font-medium text-destructive">
                      {conflictStats.unresolved}
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="text-sm">
                    <p className="font-medium">
                      {conflictStats.unresolved} conflicto{conflictStats.unresolved !== 1 ? 's' : ''} de sincronización
                    </p>
                    <p className="text-muted-foreground">
                      Requiere{conflictStats.unresolved !== 1 ? 'n' : ''} resolución manual
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </>
          )}
        </div>
      </div>

      {/* Modal de resolución de conflictos */}
      {currentConflict && (
        <ConflictResolver
          conflict={currentConflict}
          open={!!currentConflict}
          onResolve={(data, strategy) => {
            resolveConflictWithStrategy(currentConflict, strategy, data);
          }}
          onCancel={closeConflictResolution}
        />
      )}
    </TooltipProvider>
  );
};
