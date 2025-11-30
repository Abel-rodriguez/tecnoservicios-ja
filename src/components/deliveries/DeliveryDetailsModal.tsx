
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Phone, 
  Calendar, 
  MapPin, 
  FileText, 
  Package,
  CheckCircle,
  Settings,
  Shield,
  Truck,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { format, addDays } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { AbonosModal } from './AbonosModal';
import { useEntregaPaymentStatus } from '@/hooks/useEntregaPaymentStatus';
import { Progress } from '@/components/ui/progress';

interface DeliveryDetailsModalProps {
  entrega: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fromTicket?: boolean;
  ticketId?: number | null;
  onBackToTicket?: () => void;
}

export function DeliveryDetailsModal({ entrega, open, onOpenChange, fromTicket, ticketId, onBackToTicket }: DeliveryDetailsModalProps) {
  const { t } = useI18n();
  const [showAbonosModal, setShowAbonosModal] = useState(false);
  const { data: paymentStatus } = useEntregaPaymentStatus(entrega?.entrega_id, entrega?.elec_id);
  
  if (!entrega) return null;

  // Las entregas en la tabla 'entregas' ya están entregadas por defecto
  const isDelivered = true;
  
  // Calcular información de garantía
  const getWarrantyInfo = () => {
    if (!isDelivered || !entrega.fecha_vencimiento_garantia) return null;
    
    const warrantyEnd = new Date(entrega.fecha_vencimiento_garantia);
    const now = new Date();
    const isActive = now <= warrantyEnd;
    const daysLeft = Math.max(0, Math.ceil((warrantyEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    
    return {
      isActive,
      endDate: warrantyEnd,
      daysLeft
    };
  };

  const warranty = getWarrantyInfo();
  
  // Extraer datos de la estructura correcta
  const cliente = entrega.ticket?.cliente;
  const entregaTicketId = entrega.ticket?.tic_id || entrega.ticket_id;
  const electrodomestico = entrega.electrodomestico;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto w-[95vw] sm:w-full p-3 sm:p-6">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2 text-base sm:text-xl">
            <Package className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0" />
            <span className="truncate">{t.deliveries.deliveryDetails} - {t.deliveries.ticketNumber} #{entregaTicketId}</span>
            <Badge 
              variant="default"
              className="ml-auto sm:ml-2 whitespace-nowrap text-xs"
            >
              <CheckCircle className="h-3 w-3 mr-1" />
              {t.deliveries.delivered}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 sm:gap-6">
          {/* Información General de la Entrega */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary" />
                {t.deliveries.deliveryStatus}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">{t.deliveries.ticketNumber}</label>
                  <p className="text-lg font-semibold text-primary">#{entregaTicketId}</p>
                  {entrega.ticket?.creado_por && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {t.tickets.createdBy}: {entrega.ticket.creado_por}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">{t.deliveries.deliveryDate}</label>
                  <p className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {entrega.fecha_entrega ? 
                      format(new Date(entrega.fecha_entrega), 'PPP p', { locale: es }) : 
                      t.common.notAvailable}
                  </p>
                  {entrega.entregado_por && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {t.deliveries.deliveredBy}: {entrega.entregado_por}
                    </p>
                  )}
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">{t.deliveries.amountPaid}</label>
                  {paymentStatus ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold text-primary">
                            ${paymentStatus.totalPagado.toFixed(2)}
                          </p>
                          <span className="text-sm text-muted-foreground">
                            de ${paymentStatus.costoTotal.toFixed(2)}
                          </span>
                        </div>
                        {paymentStatus.estaPagadoCompleto ? (
                          <Badge variant="default">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {t.deliveries.fullyPaid}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            {t.deliveries.pendingAmount}: ${paymentStatus.montoPendiente.toFixed(2)}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        <Progress value={paymentStatus.porcentajePagado} className="h-3" />
                        <p className="text-xs text-muted-foreground text-right">
                          {paymentStatus.porcentajePagado.toFixed(1)}% {t.deliveries.paidAmount.toLowerCase()}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="p-2 bg-muted/50 rounded">
                          <p className="text-xs text-muted-foreground">{t.deliveries.initialPayment}</p>
                          <p className="font-semibold">${paymentStatus.montoPagadoInicial.toFixed(2)}</p>
                        </div>
                        <div className="p-2 bg-muted/50 rounded">
                          <p className="text-xs text-muted-foreground">{t.deliveries.totalAbonos}</p>
                          <p className="font-semibold">${paymentStatus.totalAbonos.toFixed(2)}</p>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => setShowAbonosModal(true)}
                      >
                        <DollarSign className="h-4 w-4 mr-2" />
                        {paymentStatus.estaPagadoCompleto ? t.deliveries.viewInstallments : t.deliveries.newInstallment}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-semibold text-primary">
                        ${parseFloat(String(entrega.monto_pagado || 0)).toFixed(2)}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowAbonosModal(true)}
                      >
                        <DollarSign className="h-4 w-4 mr-2" />
                        {t.deliveries.viewInstallments}
                      </Button>
                    </div>
                  )}
                </div>
                {entrega.recibido_por && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">{t.deliveries.receivedBy}</label>
                    <p className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {entrega.recibido_por}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <CheckCircle className="h-4 w-4" />
                  {t.deliveries.equipmentDelivered}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t.deliveries.equipmentDeliveredDescription}
                </div>
              </div>

              {entrega.notas && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">{t.deliveries.deliveryNotes}</label>
                  <div className="mt-1 p-3 bg-muted rounded-md">
                    <p className="text-sm whitespace-pre-wrap">{entrega.notas}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Información de Garantía */}
          {warranty && (
            <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                {t.deliveries.warrantyInfo}
              </CardTitle>
            </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">{t.deliveries.warrantyStatus}</label>
                    <div className="mt-1">
                      {warranty.isActive ? (
                        <Badge variant="default">
                          <Shield className="h-3 w-3 mr-1" />
                          {t.deliveries.warrantyActive} - {warranty.daysLeft} {t.deliveries.daysRemaining}
                        </Badge>
                      ) : (
                        <Badge variant="outline">
                          <Shield className="h-3 w-3 mr-1" />
                          {t.deliveries.warrantyExpired}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">{t.deliveries.warrantyExpiration}</label>
                    <p className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {format(warranty.endDate, 'PPP', { locale: es })}
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-muted/50 border border-border rounded-lg">
                  <div className="text-sm font-medium text-foreground mb-2">
                    📋 {t.deliveries.warrantyConditions}
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>• {t.deliveries.warrantyCondition1}</div>
                    <div>• {t.deliveries.warrantyCondition2}</div>
                    <div>• {t.deliveries.warrantyCondition3}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Información del Cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                {t.deliveries.clientInfo}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">{t.deliveries.fullName}</label>
                    <p className="font-medium">{cliente?.cli_nombre || t.common.notAvailable}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">{t.deliveries.idNumber}</label>
                    <p>{cliente?.cli_cedula || t.common.notAvailable}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">{t.deliveries.primaryPhone}</label>
                    <p className="flex items-center gap-1">
                      <Phone className="h-4 w-4" />
                      {cliente?.cli_telefono || t.common.notAvailable}
                    </p>
                  </div>
                  {cliente?.cli_telefono2 && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">{t.deliveries.secondaryPhone}</label>
                      <p className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {cliente.cli_telefono2}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Información de los Equipos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                {t.deliveries.deliveredEquipmentInfo}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {electrodomestico ? (
                <div className="p-4 border rounded-lg bg-card">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold text-lg">
                        {electrodomestico.elec_nombre_obj}
                      </h4>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      ID: {electrodomestico.elec_id}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {electrodomestico.modelo && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">{t.equipment.model}</label>
                        <p>{electrodomestico.modelo}</p>
                      </div>
                    )}
                    
                    {electrodomestico.numero_serie && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">{t.equipment.serialNumber}</label>
                        <p>{electrodomestico.numero_serie}</p>
                      </div>
                    )}
                    
                    {electrodomestico.elec_ubicacion && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">{t.deliveries.originalLocation}</label>
                        <p className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {electrodomestico.elec_ubicacion}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>{t.deliveries.equipmentNotSpecified}</p>
                </div>
              )}
            </CardContent>
          </Card>

        </div>

        {/* Nota de entregado por al final */}
        {entrega.usuario_entrego && (
          <div className="pt-4 border-t">
            <div className="text-sm text-muted-foreground text-center">
              <div className="flex items-center justify-center gap-2">
                <User className="h-4 w-4" />
                <span>
                  {t.deliveries.deliveredBy}: <span className="font-medium text-foreground">{entrega.usuario_entrego.nombre} {entrega.usuario_entrego.apellido}</span>
                </span>
              </div>
              {entrega.fecha_entrega && (
                <div className="mt-1">
                  {format(new Date(entrega.fecha_entrega), 'PPP p', { locale: es })}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center pt-4 border-t">
          {fromTicket && ticketId && onBackToTicket ? (
            <Button variant="outline" onClick={onBackToTicket}>
              {t.common.backToTicket || 'Volver al ticket'}
            </Button>
          ) : (
            <div></div>
          )}
          <Button onClick={() => onOpenChange(false)}>
            {t.common.close}
          </Button>
        </div>
      </DialogContent>

      {/* Abonos Modal */}
      {showAbonosModal && entrega?.entrega_id && entrega?.elec_id && (
        <AbonosModal
          entregaId={entrega.entrega_id}
          elecId={entrega.elec_id}
          open={showAbonosModal}
          onOpenChange={setShowAbonosModal}
        />
      )}
    </Dialog>
  );
}
