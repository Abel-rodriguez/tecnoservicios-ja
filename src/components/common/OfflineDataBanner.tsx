import { useOfflineReadOnly } from '@/contexts/OfflineReadOnlyContext';
import { WifiOff, Database } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

interface OfflineDataBannerProps {
  module?: string;
}

export const OfflineDataBanner = ({ module }: OfflineDataBannerProps) => {
  const { isOfflineMode } = useOfflineReadOnly();

  if (!isOfflineMode) return null;

  return (
    <Alert className="mb-4 border-warning bg-warning/10 animate-in fade-in-50 duration-300">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <WifiOff className="h-5 w-5 text-warning animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <AlertDescription className="font-semibold text-warning">
              📵 Modo Offline Activado
            </AlertDescription>
            <Badge variant="outline" className="gap-1 border-warning/50 text-warning text-xs">
              <Database className="h-3 w-3" />
              Cache Local
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {module 
              ? `Visualizando datos guardados de ${module}. No puedes crear, editar o eliminar registros hasta restablecer la conexión.`
              : 'Visualizando datos guardados localmente. No puedes realizar cambios hasta restablecer la conexión.'
            }
          </p>
          <p className="text-xs text-muted-foreground mt-1.5 italic">
            💡 Los datos se sincronizarán automáticamente cuando vuelva la conexión
          </p>
        </div>
      </div>
    </Alert>
  );
};
