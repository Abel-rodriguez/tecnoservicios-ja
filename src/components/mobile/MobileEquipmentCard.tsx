import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreVertical, 
  Monitor,
  User,
  MapPin,
  AlertTriangle,
  Calendar,
  Hash,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useHapticFeedback } from '@/hooks/useMobileGestures';
import { useI18n } from '@/contexts/I18nContext';

interface MobileEquipmentCardProps {
  equipment: {
    elec_id: number;
    elec_nombre_obj: string;
    elec_falla?: string;
    elec_ubicacion?: string;
    modelo?: string;
    numero_serie?: string;
    año_fabricacion?: number;
    cliente?: {
      cli_nombre: string;
    };
    created_at?: string;
  };
  onView?: (equipment: any) => void;
  onEdit?: (equipment: any) => void;
  onDelete?: (id: number) => void;
  isDeleting?: boolean;
  className?: string;
}

export const MobileEquipmentCard: React.FC<MobileEquipmentCardProps> = ({
  equipment,
  onView,
  onEdit,
  onDelete,
  isDeleting = false,
  className,
}) => {
  const { lightImpact } = useHapticFeedback();
  const { t } = useI18n();

  const hasFault = equipment.elec_falla && equipment.elec_falla.trim() !== '';

  const handleAction = (action: () => void) => {
    lightImpact();
    action();
  };

  return (
    <Card className={`transition-all duration-200 active:scale-[0.98] overflow-hidden ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Monitor className="h-4 w-4 text-primary flex-shrink-0" />
              <p className="font-semibold text-sm truncate">
                {equipment.elec_nombre_obj}
              </p>
              {hasFault && (
                <Badge variant="destructive" className="text-xs flex-shrink-0">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Con falla
                </Badge>
              )}
            </div>
            {equipment.modelo && (
              <p className="text-xs text-muted-foreground truncate">
                {equipment.modelo}
              </p>
            )}
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={(e) => e.stopPropagation()}
                disabled={isDeleting}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onView && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onView(equipment));
                  }}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  {t.common.viewDetails || 'Ver detalles'}
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onEdit(equipment));
                  }}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  {t.common.edit}
                </DropdownMenuItem>
              )}
              {onDelete && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAction(() => onDelete(equipment.elec_id));
                    }}
                    className="text-destructive focus:text-destructive"
                    disabled={isDeleting}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {isDeleting ? 'Eliminando...' : t.common.delete}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3 overflow-hidden">
        {/* Cliente */}
        {equipment.cliente && (
          <div className="flex items-center gap-2 overflow-hidden">
            <User className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <p className="text-xs text-muted-foreground truncate">
              {equipment.cliente.cli_nombre}
            </p>
          </div>
        )}

        {/* Ubicación */}
        {equipment.elec_ubicacion && (
          <div className="flex items-center gap-2 overflow-hidden">
            <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <p className="text-xs text-muted-foreground truncate">
              {equipment.elec_ubicacion}
            </p>
          </div>
        )}

        {/* Serie y año */}
        <div className="flex justify-between items-center text-xs text-muted-foreground gap-2">
          {equipment.numero_serie && (
            <div className="flex items-center gap-1 min-w-0 overflow-hidden">
              <Hash className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">
                {equipment.numero_serie}
              </span>
            </div>
          )}
          
          {equipment.año_fabricacion && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <Calendar className="h-3 w-3" />
              <span>{equipment.año_fabricacion}</span>
            </div>
          )}
        </div>

        {/* Falla si existe */}
        {hasFault && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-2 overflow-hidden">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-xs text-destructive line-clamp-2 break-words">
                {equipment.elec_falla}
              </p>
            </div>
          </div>
        )}

        {/* Botón de acción principal */}
        {onEdit && (
          <Button
            variant="outline"
            size="sm"
            className="w-full h-8"
            onClick={() => handleAction(() => onEdit(equipment))}
            disabled={isDeleting}
          >
            {t.common.edit}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};