
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Monitor, User, MapPin, AlertCircle, Edit, Trash2, Calendar, Settings, Eye } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';

interface EquipmentCardProps {
  equipment: {
    elec_id: number;
    elec_nombre_obj: string;
    cliente?: {
      cli_nombre: string;
    };
    modelo?: string;
    numero_serie?: string;
    elec_ubicacion?: string;
    elec_falla?: string;
    año_fabricacion?: number;
    created_at?: string;
    creador?: {
      username: string;
      nombre: string;
      apellido: string;
    };
  };
  onEdit: (equipment: any) => void;
  onDelete: (id: number) => void;
  onView?: (equipment: any) => void;
  isDeleting?: boolean;
}

export function EquipmentCard({ equipment, onEdit, onDelete, onView, isDeleting = false }: EquipmentCardProps) {
  const { t } = useI18n();
  const { canEditEquipment, isAdmin } = useOptimizedPermissions();
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const hasFault = equipment.elec_falla && equipment.elec_falla.trim() !== '';

  return (
    <Card className="h-full group relative overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card via-card to-accent/5">
      <CardContent className="p-5 space-y-4">
        {/* Header with ID and Status */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-primary/20">
              {t.table.id}: {equipment.elec_id}
            </Badge>
            {hasFault && (
              <Badge variant="destructive" className="text-xs font-medium bg-gradient-to-r from-destructive/20 to-destructive/10 animate-pulse">
                <AlertCircle className="h-3 w-3 mr-1" />
                {t.forms.faultDescription}
              </Badge>
            )}
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
            {onView && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onView(equipment)}
                className="h-8 w-8 p-0"
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
            {canEditEquipment && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(equipment)}
                className="h-8 w-8 p-0"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {isAdmin && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(equipment.elec_id)}
                disabled={isDeleting}
                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Equipment Name */}
        <div className="space-y-1">
          <h3 className="font-semibold text-base leading-tight line-clamp-2">
            {equipment.elec_nombre_obj}
          </h3>
          {equipment.modelo && (
            <p className="text-sm text-muted-foreground">
              {t.table.model}: {equipment.modelo}
            </p>
          )}
        </div>

        {/* Equipment Details */}
        <div className="space-y-3">
          {equipment.cliente && (
            <div className="flex items-start space-x-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">{t.table.client}</p>
                <p className="font-medium line-clamp-1" title={equipment.cliente.cli_nombre}>
                  {equipment.cliente.cli_nombre}
                </p>
              </div>
            </div>
          )}

          {equipment.numero_serie && (
            <div className="flex items-start space-x-2 text-sm">
              <Settings className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">{t.table.serialNumber}</p>
                <p className="font-medium font-mono text-xs break-all">
                  {equipment.numero_serie}
                </p>
              </div>
            </div>
          )}

          {equipment.elec_ubicacion && (
            <div className="flex items-start space-x-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">{t.table.location}</p>
                <p className="font-medium line-clamp-1">
                  {equipment.elec_ubicacion}
                </p>
              </div>
            </div>
          )}

          {equipment.año_fabricacion && (
            <div className="flex items-start space-x-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">{t.equipment.manufacturingYear}</p>
                <p className="font-medium">
                  {equipment.año_fabricacion}
                </p>
              </div>
            </div>
          )}

          {hasFault && (
            <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-destructive text-xs font-medium mb-1">{t.forms.faultDescription}</p>
                  <p className="text-sm text-destructive/80 line-clamp-3">
                    {equipment.elec_falla}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with creation info */}
        <div className="pt-2 border-t border-border space-y-1">
          {equipment.created_at && (
            <p className="text-xs text-muted-foreground">
              {t.table.createdDate}: {formatDate(equipment.created_at)}
            </p>
          )}
          {equipment.creador && (
            <p className="text-xs text-muted-foreground">
              {t.table.createdBy}: {equipment.creador.nombre} {equipment.creador.apellido} (@{equipment.creador.username})
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
