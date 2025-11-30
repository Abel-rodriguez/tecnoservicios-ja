import { useState } from 'react';
import { 
  ConflictData, 
  ConflictResolutionStrategy,
  resolveConflict,
  getDataDiff,
  suggestStrategy,
} from '@/utils/conflictResolution';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, Check, GitMerge, Server, Smartphone, Clock } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ConflictResolverProps {
  conflict: ConflictData;
  open: boolean;
  onResolve: (resolvedData: any, strategy: ConflictResolutionStrategy) => void;
  onCancel: () => void;
}

export const ConflictResolver = ({
  conflict,
  open,
  onResolve,
  onCancel,
}: ConflictResolverProps) => {
  const [selectedStrategy, setSelectedStrategy] = useState<ConflictResolutionStrategy>(
    suggestStrategy(conflict)
  );
  const [previewData, setPreviewData] = useState<any>(null);

  const diff = getDataDiff(conflict.localVersion.data, conflict.serverVersion.data);
  const diffKeys = Object.keys(diff);

  const handlePreview = (strategy: ConflictResolutionStrategy) => {
    setSelectedStrategy(strategy);
    try {
      const resolved = resolveConflict(conflict, strategy);
      setPreviewData(resolved);
    } catch (error) {
      console.error('Preview error:', error);
    }
  };

  const handleResolve = () => {
    if (previewData) {
      onResolve(previewData, selectedStrategy);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-warning" />
            Conflicto de Sincronización Detectado
          </DialogTitle>
          <DialogDescription>
            Los datos locales y del servidor difieren. Selecciona cómo resolver el conflicto.
          </DialogDescription>
        </DialogHeader>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Tabla: {conflict.table}</AlertTitle>
          <AlertDescription>
            ID: {conflict.id} • Tipo: {conflict.conflictType}
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="diff" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="diff">
              Diferencias ({diffKeys.length})
            </TabsTrigger>
            <TabsTrigger value="versions">Versiones</TabsTrigger>
            <TabsTrigger value="strategies">Resolución</TabsTrigger>
          </TabsList>

          <TabsContent value="diff" className="mt-4">
            <ScrollArea className="h-[400px] rounded-md border p-4">
              {diffKeys.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No hay diferencias detectables
                </p>
              ) : (
                <div className="space-y-4">
                  {diffKeys.map((key) => (
                    <div key={key} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{key}</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1">
                          <p className="flex items-center gap-2 font-medium text-muted-foreground">
                            <Smartphone className="h-4 w-4" />
                            Local
                          </p>
                          <code className="block rounded bg-muted p-2">
                            {JSON.stringify(diff[key].old, null, 2)}
                          </code>
                        </div>
                        <div className="space-y-1">
                          <p className="flex items-center gap-2 font-medium text-muted-foreground">
                            <Server className="h-4 w-4" />
                            Servidor
                          </p>
                          <code className="block rounded bg-muted p-2">
                            {JSON.stringify(diff[key].new, null, 2)}
                          </code>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="versions" className="mt-4">
            <ScrollArea className="h-[400px] rounded-md border p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Versión Local</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span className="text-muted-foreground">
                        {new Date(conflict.localVersion.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <Badge variant="secondary">
                      v{conflict.localVersion.version}
                    </Badge>
                  </div>
                  <code className="block rounded bg-muted p-3 text-xs">
                    {JSON.stringify(conflict.localVersion.data, null, 2)}
                  </code>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Server className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Versión Servidor</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span className="text-muted-foreground">
                        {new Date(conflict.serverVersion.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <Badge variant="secondary">
                      v{conflict.serverVersion.version}
                    </Badge>
                  </div>
                  <code className="block rounded bg-muted p-3 text-xs">
                    {JSON.stringify(conflict.serverVersion.data, null, 2)}
                  </code>
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="strategies" className="mt-4">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Selecciona una estrategia de resolución:
              </p>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={selectedStrategy === 'server-wins' ? 'default' : 'outline'}
                  className="h-auto flex-col items-start gap-2 p-4"
                  onClick={() => handlePreview('server-wins')}
                >
                  <div className="flex items-center gap-2">
                    <Server className="h-4 w-4" />
                    <span className="font-semibold">Servidor Gana</span>
                  </div>
                  <span className="text-xs text-left">
                    Usar la versión del servidor, descartar cambios locales
                  </span>
                </Button>

                <Button
                  variant={selectedStrategy === 'client-wins' ? 'default' : 'outline'}
                  className="h-auto flex-col items-start gap-2 p-4"
                  onClick={() => handlePreview('client-wins')}
                >
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    <span className="font-semibold">Cliente Gana</span>
                  </div>
                  <span className="text-xs text-left">
                    Usar la versión local, sobrescribir servidor
                  </span>
                </Button>

                <Button
                  variant={selectedStrategy === 'last-write-wins' ? 'default' : 'outline'}
                  className="h-auto flex-col items-start gap-2 p-4"
                  onClick={() => handlePreview('last-write-wins')}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">Último Cambio Gana</span>
                  </div>
                  <span className="text-xs text-left">
                    Usar la versión más reciente por timestamp
                  </span>
                </Button>

                <Button
                  variant={selectedStrategy === 'merge' ? 'default' : 'outline'}
                  className="h-auto flex-col items-start gap-2 p-4"
                  onClick={() => handlePreview('merge')}
                >
                  <div className="flex items-center gap-2">
                    <GitMerge className="h-4 w-4" />
                    <span className="font-semibold">Fusión Automática</span>
                  </div>
                  <span className="text-xs text-left">
                    Intentar combinar ambas versiones inteligentemente
                  </span>
                </Button>
              </div>

              {previewData && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Vista previa del resultado:</p>
                  <ScrollArea className="h-[150px] rounded-md border p-3">
                    <code className="text-xs">
                      {JSON.stringify(previewData, null, 2)}
                    </code>
                  </ScrollArea>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button 
            onClick={handleResolve}
            disabled={!previewData}
            className="gap-2"
          >
            <Check className="h-4 w-4" />
            Aplicar Resolución
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
