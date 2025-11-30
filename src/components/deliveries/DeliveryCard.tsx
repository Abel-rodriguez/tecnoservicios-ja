import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { User, Phone, Calendar, Package, Eye, MapPin, DollarSign, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { useEntregaPaymentStatus } from '@/hooks/useEntregaPaymentStatus';

interface DeliveryCardProps {
  entrega: any;
  onViewDetails: (entrega: any) => void;
  onDeleteDelivery?: (entrega: any) => void;
  isDeleting?: boolean;
}

export function DeliveryCard({ entrega, onViewDetails, onDeleteDelivery, isDeleting = false }: DeliveryCardProps) {
  const { t } = useI18n();
  const { data: paymentStatus } = useEntregaPaymentStatus(entrega.entrega_id, entrega.elec_id);
  
  // Extraer datos de la estructura
  const cliente = entrega.ticket?.cliente;
  const electrodomestico = entrega.electrodomestico;
  
  return (
    <Card className="w-full group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-border/50 hover:border-primary/30 bg-gradient-to-br from-card via-card to-accent/5">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-lg text-card-foreground">
                {t.deliveries.ticketNumber} #{entrega.ticket?.tic_id || entrega.ticket_id}
              </h3>
              <Badge className="bg-gradient-to-r from-green-600 to-green-500 shadow-sm">
                <CheckCircle className="h-3 w-3 mr-1" />
                {t.deliveries.delivered}
              </Badge>
              {paymentStatus && !paymentStatus.estaPagadoCompleto && (
                <Badge variant="outline" className="border-amber-600 text-amber-600 bg-amber-50 dark:bg-amber-950">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  {t.deliveries.pendingPayment}
                </Badge>
              )}
              {paymentStatus?.estaPagadoCompleto && (
                <Badge className="bg-gradient-to-r from-blue-600 to-blue-500 shadow-sm">
                  {t.deliveries.paid}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onViewDetails(entrega)}
                className="hover:bg-primary hover:text-primary-foreground border-primary/30 hover:border-primary transition-all duration-200"
              >
                <Eye className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">{t.common.viewDetails}</span>
              </Button>
              {onDeleteDelivery && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDeleteDelivery(entrega)}
                  disabled={isDeleting}
                  className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Customer Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium line-clamp-1">
                  {cliente?.cli_nombre || t.common.notSpecified}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t.clients.cedula}: {cliente?.cli_cedula || t.common.notSpecified}
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm line-clamp-1">
                  {cliente?.cli_telefono || t.common.notSpecified}
                </p>
                {cliente?.cli_telefono2 && (
                  <p className="text-xs text-muted-foreground">
                    {cliente.cli_telefono2}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Equipment Info */}
          <div className="flex items-start gap-2">
            <Package className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium line-clamp-1">
                {electrodomestico?.elec_nombre_obj || t.common.notSpecified}
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {electrodomestico?.modelo && (
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    {electrodomestico.modelo}
                  </span>
                )}
                {electrodomestico?.numero_serie && (
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    S/N: {electrodomestico.numero_serie}
                  </span>
                )}
                {electrodomestico?.elec_ubicacion && (
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {electrodomestico.elec_ubicacion}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Payment Status */}
          {paymentStatus && (
            <div className="space-y-2 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {t.deliveries.paymentStateLabel}
                </span>
                <span className="font-semibold">
                  ${paymentStatus.totalPagado.toFixed(2)} / ${paymentStatus.costoTotal.toFixed(2)}
                </span>
              </div>
              <Progress value={paymentStatus.porcentajePagado} className="h-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{paymentStatus.porcentajePagado.toFixed(0)}% {t.deliveries.percentPaid}</span>
                {!paymentStatus.estaPagadoCompleto && (
                  <span className="text-amber-600 font-medium">
                    {t.deliveries.pending} ${paymentStatus.montoPendiente.toFixed(2)}
                  </span>
                )}
              </div>
              {paymentStatus.totalAbonos > 0 && (
                <div className="text-xs text-muted-foreground">
                  {t.deliveries.initial} ${paymentStatus.montoPagadoInicial.toFixed(2)} + {t.deliveries.payments} ${paymentStatus.totalAbonos.toFixed(2)}
                </div>
              )}
            </div>
          )}

          {/* Footer with Date */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span>
                {t.deliveries.deliveryDate}: {entrega.fecha_entrega ? 
                  format(new Date(entrega.fecha_entrega), 'dd/MM/yyyy', { locale: es }) : 
                  t.common.notSpecified}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
