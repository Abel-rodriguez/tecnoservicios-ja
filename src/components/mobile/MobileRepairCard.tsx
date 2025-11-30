import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreVertical, 
  Wrench,
  User,
  Calendar,
  Clock,
  AlertCircle,
  Eye,
  Edit
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useHapticFeedback } from '@/hooks/useMobileGestures';
import { useI18n } from '@/contexts/I18nContext';
import { format } from 'date-fns';
import { es, enUS, fr, pt } from 'date-fns/locale';

interface MobileRepairCardProps {
  repair: {
    rep_id?: number;
    tic_id?: number;
    elec_nombre_obj?: string;
    falla_reparada?: string;
    reparacion?: {
      rep_fecha_inicio?: string;
      rep_fecha_fin?: string;
      cliente?: {
        cli_nombre?: string;
      };
    };
    electrodomestico?: {
      elec_nombre_obj?: string;
    };
    estado_actual?: {
      est_rep_estado?: string;
    };
    tipo_reparacion?: {
      tipo_nombre?: string;
    };
  };
  onView?: (repair: any) => void;
  onEdit?: (repair: any) => void;
  className?: string;
}

export const MobileRepairCard: React.FC<MobileRepairCardProps> = ({
  repair,
  onView,
  onEdit,
  className,
}) => {
  const { lightImpact } = useHapticFeedback();
  const { t, language } = useI18n();

  const getLocale = () => {
    switch (language) {
      case 'en': return enUS;
      case 'fr': return fr;
      case 'pt': return pt;
      default: return es;
    }
  };

  const getStatusVariant = (estado?: string) => {
    switch (estado?.toLowerCase()) {
      case 'completado':
      case 'terminado':
        return 'default';
      case 'en progreso':
      case 'reparando':
        return 'secondary';
      case 'presupuesto':
        return 'outline';
      case 'irreparable':
      case 'presupuesto rechazado':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const isCompleted = repair.reparacion?.rep_fecha_fin;
  const equipmentName = repair.elec_nombre_obj || repair.electrodomestico?.elec_nombre_obj || t.common.notSpecified;
  const clientName = repair.reparacion?.cliente?.cli_nombre || t.common.notSpecified;
  const status = repair.estado_actual?.est_rep_estado || repair.tipo_reparacion?.tipo_nombre || 'Pendiente';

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
              <Wrench className="h-4 w-4 text-primary flex-shrink-0" />
              <p className="font-semibold text-sm truncate">
                #{repair.tic_id || repair.rep_id}
              </p>
              <Badge variant={getStatusVariant(status)} className="text-xs flex-shrink-0">
                {status}
              </Badge>
            </div>
            <p className="text-sm font-medium text-foreground truncate">
              {equipmentName}
            </p>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onView && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onView(repair));
                  }}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  {t.repairs.viewDetails}
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onEdit(repair));
                  }}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  {t.common.edit}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3 overflow-hidden">
        {/* Cliente */}
        <div className="flex items-center gap-2 overflow-hidden">
          <User className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <p className="text-xs text-muted-foreground truncate">
            {clientName}
          </p>
        </div>

        {/* Falla */}
        {repair.falla_reparada && (
          <div className="flex items-start gap-2 overflow-hidden">
            <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground line-clamp-2 break-words">
              {repair.falla_reparada}
            </p>
          </div>
        )}

        {/* Fechas */}
        <div className="flex justify-between items-center text-xs text-muted-foreground">
          {repair.reparacion?.rep_fecha_inicio && (
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>
                {format(new Date(repair.reparacion.rep_fecha_inicio), 'dd/MM', { locale: getLocale() })}
              </span>
            </div>
          )}
          
          {isCompleted && repair.reparacion?.rep_fecha_fin && (
            <div className="flex items-center space-x-1 text-green-600">
              <Clock className="h-3 w-3" />
              <span>
                {format(new Date(repair.reparacion.rep_fecha_fin), 'dd/MM', { locale: getLocale() })}
              </span>
            </div>
          )}
        </div>

        {/* Botón de acción principal */}
        {onView && (
          <Button
            variant="outline"
            size="sm"
            className="w-full h-8"
            onClick={() => handleAction(() => onView(repair))}
          >
            {t.repairs.viewDetails}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};