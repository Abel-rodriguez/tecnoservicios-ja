import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Monitor, User, MapPin, AlertTriangle, Calendar, Hash, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface EquipmentDetailsModalProps {
  equipment: any;
  isOpen: boolean;
  onClose: () => void;
}

export const EquipmentDetailsModal: React.FC<EquipmentDetailsModalProps> = ({
  equipment,
  isOpen,
  onClose,
}) => {
  const { t } = useI18n();

  if (!equipment) return null;

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const hasFault = equipment.elec_falla && equipment.elec_falla.trim() !== '';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] sm:w-full max-w-2xl p-3 sm:p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-lg sm:text-xl font-bold pr-8">
                {equipment.elec_nombre_obj}
              </DialogTitle>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {t.equipment.equipmentDetails}
              </p>
            </div>
            <Badge variant="secondary" className="text-xs flex-shrink-0">
              #{equipment.elec_id}
            </Badge>
          </div>
          
          {hasFault && (
            <Badge variant="destructive" className="w-fit text-xs flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Con falla
            </Badge>
          )}
        </DialogHeader>

        <div className="space-y-4">
          {/* Main Information Card */}
          <Card>
            <CardContent className="p-3 sm:p-4 space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                {t.equipment.equipmentInfo}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{t.equipment.equipmentName}</p>
                  <p className="font-medium">{equipment.elec_nombre_obj}</p>
                </div>

                {equipment.modelo && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">{t.equipment.model}</p>
                    <p className="font-medium">{equipment.modelo}</p>
                  </div>
                )}

                {equipment.numero_serie && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">{t.equipment.serialNumber}</p>
                    <p className="font-medium font-mono text-xs">{equipment.numero_serie}</p>
                  </div>
                )}

                {equipment.año_fabricacion && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">{t.equipment.manufacturingYear}</p>
                    <p className="font-medium">{equipment.año_fabricacion}</p>
                  </div>
                )}

                {equipment.elec_ubicacion && (
                  <div className="space-y-1 sm:col-span-2">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {t.equipment.location}
                    </p>
                    <p className="font-medium">{equipment.elec_ubicacion}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Client Information Card */}
          {equipment.cliente && (
            <Card>
              <CardContent className="p-3 sm:p-4 space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Cliente
                </h3>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">Nombre</p>
                      <p className="font-medium">{equipment.cliente.cli_nombre}</p>
                    </div>
                  </div>

                  {equipment.cliente.cli_telefono && (
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground">{t.clients.telefono}</p>
                        <p className="font-medium font-mono">{equipment.cliente.cli_telefono}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Fault Information Card */}
          {hasFault && (
            <Card className="border-destructive/50">
              <CardContent className="p-3 sm:p-4 space-y-2">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-4 w-4" />
                  {t.equipment.faultDescription}
                </h3>
                <p className="text-sm break-words">
                  {equipment.elec_falla}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Additional Information Card */}
          <Card>
            <CardContent className="p-3 sm:p-4 space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {t.equipment.additionalInfo}
              </h3>

              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Fecha de registro</p>
                  </div>
                  <p className="font-medium text-xs">
                    {formatDate(equipment.created_at)}
                  </p>
                </div>
                
                {equipment.creador && (
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <User className="h-3 w-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{t.table.createdBy}</p>
                    </div>
                    <p className="font-medium text-xs">
                      {equipment.creador.nombre} {equipment.creador.apellido}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end pt-2">
          <Button onClick={onClose} variant="outline" size="sm">
            <X className="h-4 w-4 mr-1" />
            {t.common.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
