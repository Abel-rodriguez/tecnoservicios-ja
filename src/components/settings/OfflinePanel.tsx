import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Cloud,
  CloudOff,
  Trash2,
  RefreshCw,
  Database,
  HardDrive,
  Archive,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useOfflineManager } from '@/hooks/useOfflineManager';
import { useI18n } from '@/contexts/I18nContext';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export const OfflinePanel = () => {
  const { t } = useI18n();
  const {
    stats,
    pendingOps,
    isLoading,
    isOnline,
    isSyncing,
    clearPendingOperation,
    clearOldOperations,
    clearExpiredCache,
    clearAll,
    syncNow,
    formatStorageSize,
    refreshStats,
  } = useOfflineManager();

  const [showClearAllDialog, setShowClearAllDialog] = useState(false);
  const [showClearOldDialog, setShowClearOldDialog] = useState(false);

  // Calcular el porcentaje de uso de almacenamiento (máximo 5MB)
  const maxStorage = 5 * 1024 * 1024; // 5MB
  const storagePercentage = (stats.storageUsed / maxStorage) * 100;

  const handleClearAll = async () => {
    await clearAll();
    setShowClearAllDialog(false);
  };

  const handleClearOld = async () => {
    await clearOldOperations();
    setShowClearOldDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Administración de Datos Offline
          </h2>
          <p className="text-muted-foreground">
            Gestiona el almacenamiento local y la sincronización de datos
          </p>
        </div>
        <Button
          onClick={refreshStats}
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>

      {/* Estado de Conexión */}
      <Alert className={isOnline ? 'border-primary' : 'border-destructive'}>
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Wifi className="h-5 w-5 text-primary" />
          ) : (
            <WifiOff className="h-5 w-5 text-destructive" />
          )}
        </div>
        <AlertDescription className="flex items-center justify-between">
          <span className="font-medium">
            {isOnline ? 'Conectado' : 'Sin conexión'}
          </span>
          {isSyncing && (
            <Badge variant="secondary" className="gap-1">
              <RefreshCw className="h-3 w-3 animate-spin" />
              Sincronizando...
            </Badge>
          )}
        </AlertDescription>
      </Alert>

      {/* Estadísticas Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Operaciones Pendientes
            </CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingOperations}</div>
            {stats.oldestPending && (
              <p className="text-xs text-muted-foreground">
                Más antigua: {formatDistanceToNow(stats.oldestPending, { 
                  addSuffix: true,
                  locale: es 
                })}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Almacenamiento Usado
            </CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatStorageSize(stats.storageUsed)}
            </div>
            <Progress value={storagePercentage} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {storagePercentage.toFixed(1)}% de 5MB
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Ratio de Compresión
            </CardTitle>
            <Archive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.compressionRatio}%</div>
            <p className="text-xs text-muted-foreground">
              Ahorro de espacio
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Elementos en Cache
            </CardTitle>
            <Cloud className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.cacheSize}</div>
            <p className="text-xs text-muted-foreground">
              Operaciones almacenadas
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Operaciones Pendientes */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Operaciones Pendientes</CardTitle>
              <CardDescription>
                Lista de operaciones esperando sincronización
              </CardDescription>
            </div>
            {isOnline && stats.pendingOperations > 0 && (
              <Button
                onClick={syncNow}
                disabled={isSyncing}
                size="sm"
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
                Sincronizar Ahora
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {pendingOps.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-primary mb-4" />
              <p className="text-sm font-medium">No hay operaciones pendientes</p>
              <p className="text-xs text-muted-foreground mt-1">
                Todos los cambios están sincronizados
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingOps.map((op) => (
                <div
                  key={op.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="shrink-0">
                        {op.method}
                      </Badge>
                      <p className="text-sm font-medium truncate">
                        {op.url}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(new Date(op.timestamp), { 
                        addSuffix: true,
                        locale: es 
                      })}
                      {op.retryCount > 0 && (
                        <>
                          <Separator orientation="vertical" className="h-3" />
                          <span>{op.retryCount} reintentos</span>
                        </>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => clearPendingOperation(op.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Herramientas de Limpieza */}
      <Card>
        <CardHeader>
          <CardTitle>Herramientas de Limpieza</CardTitle>
          <CardDescription>
            Administra el almacenamiento local y elimina datos obsoletos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <p className="text-sm font-medium">Limpiar Cache Expirado</p>
                <p className="text-xs text-muted-foreground">
                  Elimina datos en cache que han expirado
                </p>
              </div>
              <Button
                variant="outline"
                onClick={clearExpiredCache}
                disabled={isLoading}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Limpiar
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <p className="text-sm font-medium">Eliminar Operaciones Antiguas</p>
                <p className="text-xs text-muted-foreground">
                  Elimina operaciones pendientes de más de 7 días
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowClearOldDialog(true)}
                disabled={isLoading || stats.pendingOperations === 0}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Limpiar
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg border-destructive/50">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">Eliminar Todos los Datos</p>
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Elimina todos los datos offline (operaciones y cache)
                </p>
              </div>
              <Button
                variant="destructive"
                onClick={() => setShowClearAllDialog(true)}
                disabled={isLoading}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Limpiar Todo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Diálogo de Confirmación - Limpiar Todo */}
      <Dialog open={showClearAllDialog} onOpenChange={setShowClearAllDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar todos los datos offline?</DialogTitle>
            <DialogDescription>
              Esta acción eliminará todas las operaciones pendientes y el cache local.
              Los datos que no se hayan sincronizado se perderán permanentemente.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowClearAllDialog(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleClearAll}
            >
              Eliminar Todo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Confirmación - Limpiar Antiguas */}
      <Dialog open={showClearOldDialog} onOpenChange={setShowClearOldDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar operaciones antiguas?</DialogTitle>
            <DialogDescription>
              Esta acción eliminará todas las operaciones pendientes de más de 7 días.
              Estas operaciones probablemente ya no sean válidas.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowClearOldDialog(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleClearOld}
            >
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
