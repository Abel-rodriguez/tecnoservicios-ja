import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  Calendar, 
  User, 
  DollarSign, 
  Package, 
  Monitor, 
  Wrench,
  Phone,
  MapPin
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { RepairStatusActions } from './RepairStatusActions';
import { RepairStatusHistory } from './RepairStatusHistory';
import { useEstadoReparacion } from '@/hooks/useReparacionesDetalle';

interface RepairDetailsModalProps {
  repair: any;
  isOpen: boolean;
  onClose: () => void;
  fromTicket?: boolean;
  ticketId?: number | null;
  onBackToTicket?: () => void;
}

export function RepairDetailsModal({ repair, isOpen, onClose, fromTicket, ticketId, onBackToTicket }: RepairDetailsModalProps) {
  const { t } = useI18n();
  const { data: estadoActual, refetch } = useEstadoReparacion(repair?.reparacion?.rep_id);

  if (!repair) return null;

  const handleStatusChange = () => {
    refetch();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto w-[95vw] sm:w-full p-3 sm:p-6">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2 text-base sm:text-lg">
            <span className="truncate">{t.repairs.repairDetailsTitle}{repair.tic_id}</span>
            <Badge variant="secondary" className="text-xs whitespace-nowrap">
              {repair?.tipo_reparacion?.tipo_nombre}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Información Principal */}
          <div className="space-y-4">
            {/* Información del Cliente */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {t.repairs.clientInformation}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="font-medium">{repair?.reparacion?.cliente?.cli_nombre}</p>
                  <p className="text-sm text-muted-foreground">
                    {t.repairs.idCard} {repair?.reparacion?.cliente?.cli_cedula}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-3 w-3" />
                  {repair?.reparacion?.cliente?.cli_telefono}
                  {repair?.reparacion?.cliente?.cli_telefono2 && (
                    <span className="text-muted-foreground">
                      / {repair?.reparacion?.cliente?.cli_telefono2}
                    </span>
                  )}
                </div>
                {repair?.ticket?.creado_por && (
                  <div className="mt-2 pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      Ticket creado por: {repair.ticket.creado_por}
                    </p>
                  </div>
                )}
                {repair?.creado_por && (
                  <div className="mt-1">
                    <p className="text-xs text-muted-foreground">
                      Reparación registrada por: {repair.creado_por}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Información del Equipo */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Monitor className="h-4 w-4" />
                  {t.repairs.equipmentInformation}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="font-medium">{repair?.electrodomestico?.elec_nombre_obj}</p>
                  {repair?.electrodomestico?.modelo && (
                    <p className="text-sm text-muted-foreground">
                      {t.repairs.model} {repair?.electrodomestico?.modelo}
                    </p>
                  )}
                  {repair?.electrodomestico?.numero_serie && (
                    <p className="text-sm text-muted-foreground">
                      {t.repairs.series} {repair?.electrodomestico?.numero_serie}
                    </p>
                  )}
                </div>
                {repair?.electrodomestico?.elec_ubicacion && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-3 w-3" />
                    {repair?.electrodomestico?.elec_ubicacion}
                  </div>
                )}
                {repair?.electrodomestico?.elec_falla && (
                  <div className="mt-2">
                    <p className="text-xs text-muted-foreground">{t.repairs.reportedFailure}</p>
                    <p className="text-sm">{repair?.electrodomestico?.elec_falla}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Información de la Reparación */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Wrench className="h-4 w-4" />
                  {t.repairs.repairDetails}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">{t.repairs.repairedFailure}</p>
                  <p className="text-sm">{repair?.falla_reparada}</p>
                </div>
                
                {repair?.notas_tecnico && (
                  <div>
                    <p className="text-xs text-muted-foreground">{t.repairs.technicianNotes}</p>
                    <p className="text-sm">{repair?.notas_tecnico}</p>
                  </div>
                )}

                {repair?.producto_usado && (
                  <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <Package className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.repairs.usedProduct}</p>
                      <p className="text-sm font-medium">
                        {repair?.producto_usado?.producto_nombre}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.repairs.quantity} {repair?.cantidad_usada} | {t.repairs.price} ${repair?.producto_usado?.precio}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Estado y Acciones */}
          <div className="space-y-4">
            {/* Estado Actual y Acciones */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t.repairs.statusAndActions}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {estadoActual && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{t.repairs.currentStatus}</span>
                      <Badge variant="outline">
                        {estadoActual.estado.est_rep_estado}
                      </Badge>
                    </div>
                    <RepairStatusActions 
                      repairId={repair?.reparacion?.rep_id}
                      currentStatus={estadoActual.estado.est_rep_estado}
                      onStatusChange={handleStatusChange}
                    />
                  </div>
                )}
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-lg font-semibold text-green-600">
                    <DollarSign className="h-4 w-4" />
                    ${repair?.costo_reparacion}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{t.repairs.repairDate}</p>
                    <p className="text-sm">
                      {format(new Date(repair?.fecha_reparacion), 'dd/MM/yyyy HH:mm', { locale: es })}
                    </p>
                    {repair?.usuario_creador && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Por: {repair.usuario_creador.nombre} {repair.usuario_creador.apellido}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Historial de Estados */}
            <RepairStatusHistory repairId={repair?.reparacion?.rep_id} />

            {/* Información Adicional */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t.repairs.additionalInformation}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">{t.repairs.startDate}</p>
                    <p>{format(new Date(repair?.reparacion?.rep_fecha_inicio), 'dd/MM/yyyy', { locale: es })}</p>
                  </div>
                  {repair?.reparacion?.rep_fecha_fin && (
                    <div>
                      <p className="text-muted-foreground">{t.repairs.endDate}</p>
                      <p>{format(new Date(repair?.reparacion?.rep_fecha_fin), 'dd/MM/yyyy', { locale: es })}</p>
                    </div>
                  )}
                </div>
                
                {repair?.reparacion?.rep_falla_ec && (
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground">{t.repairs.originalFailure}</p>
                    <p className="text-sm">{repair?.reparacion?.rep_falla_ec}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t">
          {fromTicket && ticketId && onBackToTicket ? (
            <Button variant="outline" onClick={onBackToTicket}>
              {t.common.backToTicket || 'Volver al ticket'}
            </Button>
          ) : (
            <div></div>
          )}
          <Button onClick={onClose}>
            {t.common.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}