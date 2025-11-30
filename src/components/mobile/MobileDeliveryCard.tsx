import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreVertical, 
  Package,
  MapPin,
  Calendar,
  DollarSign,
  Phone,
  Eye,
  Shield,
  CheckCircle,
  AlertCircle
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
import { useEntregaPaymentStatus } from '@/hooks/useEntregaPaymentStatus';
import { Progress } from '@/components/ui/progress';

interface MobileDeliveryCardProps {
  delivery: {
    entrega_id: number;
    ticket_numero?: string;
    cliente_nombre?: string;
    direccion?: string;
    fecha_entrega: string;
    monto_pagado?: number;
    estado?: string;
    telefono?: string;
    fecha_vencimiento_garantia?: string;
    electrodomestico?: {
      elec_id: number;
      elec_nombre_obj?: string;
    };
  };
  onView?: (delivery: any) => void;
  onCall?: (delivery: any) => void;
  onNavigate?: (delivery: any) => void;
  className?: string;
}

export const MobileDeliveryCard: React.FC<MobileDeliveryCardProps> = ({
  delivery,
  onView,
  onCall,
  onNavigate,
  className,
}) => {
  const { lightImpact } = useHapticFeedback();
  const { t, language } = useI18n();
  
  const { data: paymentStatus } = useEntregaPaymentStatus(
    delivery.entrega_id,
    delivery.electrodomestico?.elec_id
  );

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
      case 'entregado':
        return 'default';
      case 'pendiente':
        return 'secondary';
      case 'cancelado':
        return 'destructive';
      default:
        return 'outline';
    }
  };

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
              <Package className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <p className="font-semibold text-sm truncate">
                #{delivery.ticket_numero || delivery.entrega_id}
              </p>
              {delivery.estado && (
                <Badge variant={getStatusVariant(delivery.estado)} className="text-xs flex-shrink-0">
                  {delivery.estado}
                </Badge>
              )}
            </div>
            <p className="text-sm font-medium text-foreground truncate">
              {delivery.cliente_nombre || t.common.notSpecified}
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
                    handleAction(() => onView(delivery));
                  }}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  {t.deliveries.viewDetails}
                </DropdownMenuItem>
              )}
              {onCall && delivery.telefono && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onCall(delivery));
                  }}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  {t.deliveries.call}
                </DropdownMenuItem>
              )}
              {onNavigate && delivery.direccion && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onNavigate(delivery));
                  }}
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  {t.deliveries.navigate}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3 overflow-hidden">
        {/* Información de ubicación */}
        {delivery.direccion && (
          <div className="flex items-start gap-2 overflow-hidden min-w-0">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground line-clamp-2 break-words min-w-0 flex-1">
              {delivery.direccion}
            </p>
          </div>
        )}

        {/* Fecha */}
        <div className="flex items-center space-x-2 overflow-hidden min-w-0">
          <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <span className="text-xs text-muted-foreground truncate min-w-0">
            {format(new Date(delivery.fecha_entrega), 'dd MMM yyyy', { locale: getLocale() })}
          </span>
        </div>

        {/* Payment Status or Warranty */}
        {paymentStatus && (
          <div className="space-y-2">
            {paymentStatus.estaPagadoCompleto && delivery.fecha_vencimiento_garantia ? (
              // Show warranty when fully paid
              <>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{t.deliveries.warrantyUntil}</span>
                </div>
                <p className="font-medium text-sm">
                  {new Date(delivery.fecha_vencimiento_garantia).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <Badge className="w-full justify-center bg-primary">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {t.deliveries.fullyPaidBadge}
                </Badge>
              </>
            ) : (
              // Show payment status when not fully paid
              <>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-primary" />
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
                
                <Badge variant="secondary" className="w-full justify-center">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  {t.deliveries.makingPayments}
                </Badge>
              </>
            )}
          </div>
        )}

        {/* Botón de acción principal */}
        {onView && (
          <Button
            variant="outline"
            size="sm"
            className="w-full h-8"
            onClick={() => handleAction(() => onView(delivery))}
          >
            {t.deliveries.viewDetails}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};