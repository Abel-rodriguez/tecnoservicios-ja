import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Calendar, 
  User, 
  DollarSign, 
  Package, 
  Monitor, 
  Wrench,
  Eye,
  Edit2,
  MapPin,
  Hash,
  FileText,
  Trash2
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';

interface RepairCardProps {
  repair: any;
  onViewDetails?: (repair: any) => void;
  onEditRepair?: (repair: any) => void;
  onDeleteRepair?: (repair: any) => void;
  isDeleting?: boolean;
}

export function RepairCard({ repair, onViewDetails, onEditRepair, onDeleteRepair, isDeleting = false }: RepairCardProps) {
  const { t } = useI18n();
  const { canEditRepairs, isAdmin } = useOptimizedPermissions();

  const getStatusBadgeVariant = (tipoId: number) => {
    switch (tipoId) {
      case 2: return 'default'; // Reparación completa
      case 1: return 'secondary'; // Presupuesto
      case 3: return 'destructive'; // Irreparable
      case 6: return 'outline'; // Presupuesto rechazado
      default: return 'secondary';
    }
  };

  const getStatusColor = (estado: string | null) => {
    if (!estado) return 'text-muted-foreground';
    
    const estadoLower = estado.toLowerCase();
    if (estadoLower.includes('reparado') || estadoLower.includes('entregado')) {
      return 'text-green-600 bg-green-50 border-green-200';
    }
    if (estadoLower.includes('proceso') || estadoLower.includes('diagnóstico')) {
      return 'text-blue-600 bg-blue-50 border-blue-200';
    }
    if (estadoLower.includes('irreparable') || estadoLower.includes('rechazado')) {
      return 'text-red-600 bg-red-50 border-red-200';
    }
    return 'text-amber-600 bg-amber-50 border-amber-200';
  };

  return (
    <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-border/50 hover:border-primary/30 bg-gradient-to-br from-card via-card to-secondary/5">
      <CardHeader className="pb-3 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="font-mono text-xs border-primary/20 bg-primary/5 font-medium">
              <Hash className="h-3 w-3 mr-1" />
              {repair?.tic_id}
            </Badge>
            <Badge variant={getStatusBadgeVariant(repair?.tipo_reparacion_id)} className="font-medium shadow-sm">
              {repair?.tipo_reparacion?.tipo_nombre}
            </Badge>
            {repair?.estado_actual && (
              <Badge variant="outline" className={`text-xs font-medium ${getStatusColor(repair.estado_actual.est_rep_estado)}`}>
                {repair.estado_actual.est_rep_estado}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {onViewDetails && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onViewDetails(repair)}
                className="h-8 w-8 p-0 hover:bg-primary/10"
                title={t.repairs.viewDetails}
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
            {onEditRepair && canEditRepairs && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onEditRepair(repair)}
                className="h-8 w-8 p-0 hover:bg-primary/10"
                title={t.repairs.editRepairAction}
              >
                <Edit2 className="h-4 w-4" />
              </Button>
            )}
            {onDeleteRepair && isAdmin && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onDeleteRepair(repair)}
                disabled={isDeleting}
                className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                title={t.common.delete || 'Eliminar'}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pb-4">
        {/* Cliente */}
        <div className="flex items-start gap-3 p-2.5 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
          <div className="mt-0.5 p-2 rounded-md bg-primary/10">
            <User className="h-4 w-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-foreground">
              {repair?.reparacion?.cliente?.cli_nombre}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.clients.cedula}: {repair?.reparacion?.cliente?.cli_cedula}
            </p>
          </div>
        </div>

        <Separator className="my-2" />

        {/* Electrodoméstico */}
        <div className="flex items-start gap-3 p-2.5 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
          <div className="mt-0.5 p-2 rounded-md bg-secondary/50">
            <Monitor className="h-4 w-4 text-secondary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-foreground">
              {repair?.electrodomestico?.elec_nombre_obj}
            </p>
            {repair?.electrodomestico?.modelo && (
              <p className="text-xs text-muted-foreground">
                Modelo: {repair.electrodomestico.modelo}
              </p>
            )}
            {repair?.electrodomestico?.elec_ubicacion && (
              <div className="flex items-center gap-1 mt-1">
                <MapPin className="h-3 w-3 text-muted-foreground" />
                <p className="text-xs text-muted-foreground truncate">
                  {repair.electrodomestico.elec_ubicacion}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Falla reparada */}
        <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
          <Wrench className="h-4 w-4 text-accent-foreground mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-accent-foreground mb-1">
              {t.repairs.repairedFailure}
            </p>
            <p className="text-sm line-clamp-2 leading-relaxed text-foreground">
              {repair?.falla_reparada}
            </p>
          </div>
        </div>

        {/* Producto usado */}
        {repair?.producto_usado && (
          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-muted/20 text-sm">
            <div className="p-1.5 rounded-md bg-primary/10">
              <Package className="h-3.5 w-3.5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground font-medium">Repuesto:</span>
              <p className="font-medium truncate text-foreground text-sm">
                {repair.producto_usado.producto_nombre}
              </p>
            </div>
            <Badge variant="secondary" className="text-xs font-semibold">
              x{repair.cantidad_usada}
            </Badge>
          </div>
        )}

        <Separator className="my-2" />

        {/* Footer: Costo y Fecha */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-2 rounded-lg bg-green-50 dark:bg-green-950/30 shrink-0">
              <DollarSign className="h-4 w-4 text-green-600 dark:text-green-500" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground font-medium">Costo</p>
              <p className="text-base font-bold text-green-600 dark:text-green-500 truncate">
                ${parseFloat(repair?.costo_reparacion || 0).toFixed(2)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/30 px-2.5 py-1.5 rounded-md shrink-0">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium whitespace-nowrap">{format(new Date(repair?.fecha_reparacion), 'dd/MM/yy', { locale: es })}</span>
          </div>
        </div>

        {/* Notas técnico (si existen) */}
        {repair?.notas_tecnico && (
          <>
            <Separator className="my-2" />
            <div className="flex items-start gap-2 text-xs p-2.5 rounded-lg bg-muted/20">
              <FileText className="h-3.5 w-3.5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-muted-foreground font-semibold mb-1">Notas técnico:</p>
                <p className="text-foreground line-clamp-2 leading-relaxed">
                  {repair.notas_tecnico}
                </p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
