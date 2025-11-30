import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Package, Calendar, DollarSign, CreditCard, Shield, CheckCircle, AlertCircle, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useI18n } from '@/contexts/I18nContext';
import { useEntregaPaymentStatus } from '@/hooks/useEntregaPaymentStatus';
import { Progress } from '@/components/ui/progress';
import { AbonosModal } from './AbonosModal';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';

interface IndividualDeliveryListProps {
  entregas: any[];
  onViewDetails?: (entrega: any) => void;
  onDeleteDelivery?: (entrega: any) => void;
  deletingId?: number;
  isLoading?: boolean;
  isCompact?: boolean;
}

export function IndividualDeliveryList({ 
  entregas, 
  onViewDetails,
  onDeleteDelivery,
  deletingId,
  isLoading = false,
  isCompact = false
}: IndividualDeliveryListProps) {
  const { t } = useI18n();
  const { isAdmin } = useOptimizedPermissions();
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (entregas.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2">
          {t.deliveries.noDeliveriesRegistered}
        </h3>
        <p className="text-muted-foreground">
          {t.deliveries.deliveriesWillAppear}
        </p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getWarrantyStatus = (warrantyDate: string) => {
    const today = new Date();
    const warranty = new Date(warrantyDate);
    const daysLeft = Math.ceil((warranty.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return { status: 'expired', label: t.deliveries.expired, color: 'destructive' };
    if (daysLeft <= 7) return { status: 'expiring', label: `${daysLeft} ${t.deliveries.days}`, color: 'destructive' };
    if (daysLeft <= 15) return { status: 'warning', label: `${daysLeft} ${t.deliveries.days}`, color: 'orange' };
    return { status: 'active', label: `${daysLeft} ${t.deliveries.days}`, color: 'default' };
  };

  const DeliveryPaymentInfo = ({ entregaId, elecId, warrantyDate }: { entregaId: number; elecId?: number; warrantyDate?: string }) => {
    const { data: paymentStatus } = useEntregaPaymentStatus(entregaId, elecId);
    const [showAbonosModal, setShowAbonosModal] = useState(false);
    
    if (!paymentStatus) return null;
    
    // Si está pagado completamente, mostrar garantía
    if (paymentStatus.estaPagadoCompleto && warrantyDate) {
      const warranty = new Date(warrantyDate);
      const today = new Date();
      const daysLeft = Math.ceil((warranty.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      return (
        <>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">{t.deliveries.warrantyUntil}</span>
            </div>
            <p className="font-medium">
              {new Date(warrantyDate).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-green-600 dark:bg-green-700 text-white">
                <CheckCircle className="h-3 w-3 mr-1" />
                {t.deliveries.fullyPaidBadge}
              </Badge>
              {daysLeft > 0 && (
                <Badge variant="outline" className="text-primary border-primary">
                  {daysLeft} {t.deliveries.days}
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAbonosModal(true);
                }}
                className="h-7 text-xs"
              >
                <Eye className="h-3 w-3 mr-1" />
                {t.deliveries.viewInstallments}
              </Button>
            </div>
          </div>
          {showAbonosModal && elecId && (
            <AbonosModal
              entregaId={entregaId}
              elecId={elecId}
              open={showAbonosModal}
              onOpenChange={setShowAbonosModal}
            />
          )}
        </>
      );
    }
    
    // Si está siendo abonado, mostrar estado de pago
    return (
      <>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-green-600 dark:text-green-500" />
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">{t.deliveries.paymentStateLabel}</span>
                <span className="font-medium">
                  {paymentStatus.porcentajePagado.toFixed(0)}%
                </span>
              </div>
              <Progress value={paymentStatus.porcentajePagado} className="h-2" />
              <div className="flex justify-between text-xs mt-1">
                <span className="text-muted-foreground">
                  ${paymentStatus.totalPagado.toFixed(2)} / ${paymentStatus.costoTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="border-amber-600 dark:border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30">
              <AlertCircle className="h-3 w-3 mr-1" />
              {t.deliveries.makingPayments}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowAbonosModal(true);
              }}
              className="h-7 text-xs"
            >
              <DollarSign className="h-3 w-3 mr-1" />
              {t.deliveries.newInstallment}
            </Button>
          </div>
        </div>
        {showAbonosModal && elecId && (
          <AbonosModal
            entregaId={entregaId}
            elecId={elecId}
            open={showAbonosModal}
            onOpenChange={setShowAbonosModal}
          />
        )}
      </>
    );
  };

  return (
    <div className={isCompact ? "space-y-2" : "space-y-4"}>
      {entregas.map((entrega) => {
        
        return (
          <Card key={entrega.entrega_id} className={`group hover:shadow-md transition-all duration-200 ${isCompact ? 'hover:border-primary/30' : ''}`}>
            <CardContent className={isCompact ? "p-3" : "pt-4"}>
              <div className={isCompact ? "space-y-2" : "space-y-4"}>
                {/* Header */}
                {isCompact ? (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Package className="w-5 h-5 text-primary flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm truncate">{entrega.electrodomestico?.elec_nombre_obj}</span>
                          <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20 whitespace-nowrap">
                            #{entrega.ticket_id}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {entrega.ticket?.cliente?.cli_nombre}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-semibold text-green-600">${entrega.monto_pagado}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{formatDate(entrega.fecha_entrega)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      {onViewDetails && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onViewDetails(entrega)}
                          className="h-8 w-8 p-0 hover:bg-primary/10"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      )}
                      {onDeleteDelivery && isAdmin && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onDeleteDelivery(entrega)}
                          disabled={deletingId === entrega.entrega_id}
                          className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">
                          {entrega.electrodomestico?.elec_nombre_obj}
                        </h3>
                        <Badge variant="outline">
                          {t.deliveries.ticketNumber} #{entrega.ticket_id}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t.deliveries.client}: {entrega.ticket?.cliente?.cli_nombre}
                      </p>
                    </div>
                    
                    <div className="flex flex-col sm:items-end gap-1">
                      <div className="flex items-center gap-2 text-lg font-bold">
                        <DollarSign className="h-4 w-4" />
                        ${entrega.monto_pagado}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formatDate(entrega.fecha_entrega)}
                      </div>
                    </div>
                  </div>
                )}

                {/* Details */}
                {!isCompact && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    {entrega.electrodomestico?.modelo && (
                      <p><span className="font-medium">{t.deliveries.model}:</span> {entrega.electrodomestico.modelo}</p>
                    )}
                    {entrega.electrodomestico?.numero_serie && (
                      <p><span className="font-medium">{t.deliveries.series}:</span> {entrega.electrodomestico.numero_serie}</p>
                    )}
                    {entrega.recibido_por && (
                      <p><span className="font-medium">{t.deliveries.receivedBy}:</span> {entrega.recibido_por}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <p><span className="font-medium">{t.deliveries.client}:</span> {entrega.ticket?.cliente?.cli_cedula}</p>
                    <p><span className="font-medium">{t.common.phone}:</span> {entrega.ticket?.cliente?.cli_telefono}</p>
                  </div>
                </div>
                )}

                {/* Notes */}
                {!isCompact && entrega.notas && (
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm"><span className="font-medium">{t.deliveries.notes}:</span> {entrega.notas}</p>
                  </div>
                )}

                {/* Footer */}
                {!isCompact && (
                <div className="flex flex-col gap-3 pt-2 border-t">
                  <DeliveryPaymentInfo 
                    entregaId={entrega.entrega_id} 
                    elecId={entrega.electrodomestico?.elec_id}
                    warrantyDate={entrega.fecha_vencimiento_garantia}
                  />
                  
                  <div className="flex gap-2">
                    {onViewDetails && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewDetails(entrega)}
                        className="flex-1"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        {t.deliveries.viewDetails}
                      </Button>
                    )}
                    {onDeleteDelivery && isAdmin && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDeleteDelivery(entrega)}
                        disabled={deletingId === entrega.entrega_id}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}