import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Eye, 
  Trash2, 
  Calendar, 
  User, 
  Wrench, 
  FileText, 
  Package, 
  CheckCircle2,
  Truck
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { Separator } from '@/components/ui/separator';

interface EnhancedTicketCardProps {
  ticket: any;
  onViewDetails: (ticket: any) => void;
  onDeleteTicket: (ticketId: number) => void;
  isCompact?: boolean;
}

export const EnhancedTicketCard: React.FC<EnhancedTicketCardProps> = ({ 
  ticket, 
  onViewDetails, 
  onDeleteTicket,
  isCompact = false
}) => {
  const { t } = useI18n();

  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case 'fullyDelivered':
        return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20';
      case 'partiallyDelivered':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20';
    }
  };

  const getDeliveryStatusText = (status: string) => {
    switch (status) {
      case 'fullyDelivered':
        return t.tickets.fullyDelivered;
      case 'partiallyDelivered':
        return t.tickets.partiallyDelivered;
      default:
        return t.tickets.notDelivered;
    }
  };

  if (isCompact) {
    return (
      <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-secondary/5 border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <FileText className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm">Ticket #{ticket.tic_id}</span>
                  <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                    {format(new Date(ticket.tic_fecha), 'dd/MM', { locale: es })}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {ticket.cliente?.cli_nombre || t.tickets.clientNotAvailable}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {ticket.electrodomesticos?.length || 0} {t.tickets.appliancesLabel}
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <Badge className={`${getDeliveryStatusColor(ticket.deliveryStatus)} text-xs px-1 py-0`}>
                    {ticket.deliveredCount}/{ticket.totalElectrodomesticos}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onViewDetails(ticket)}
                className="h-8 w-8 p-0 hover:bg-primary/10"
              >
                <Eye className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDeleteTicket(ticket.tic_id)}
                className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-secondary/5 border-border/50 hover:border-primary/30 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
      <CardHeader className="pb-3 space-y-3">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-base sm:text-lg text-card-foreground flex items-center gap-2">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
            <span className="truncate">Ticket #{ticket.tic_id}</span>
          </CardTitle>
          <Badge variant="outline" className="bg-gradient-to-r from-primary/20 to-primary/10 text-primary border-primary/30 text-xs whitespace-nowrap font-medium">
            {format(new Date(ticket.tic_fecha), 'dd/MM/yyyy', { locale: es })}
          </Badge>
        </div>
        
        {/* Cliente */}
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <span className="font-medium text-card-foreground truncate">
            {ticket.cliente?.cli_nombre || t.tickets.clientNotAvailable}
          </span>
          {ticket.cliente?.cli_cedula && (
            <Badge variant="secondary" className="text-xs bg-secondary/50 text-secondary-foreground whitespace-nowrap">
              {ticket.cliente.cli_cedula}
            </Badge>
          )}
        </div>
      </CardHeader>

      <Separator className="bg-border" />

      <CardContent className="space-y-3 pt-4 flex-1 flex flex-col">
        {/* Electrodomésticos - Info compacta */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm font-medium text-card-foreground">
                {t.tickets.appliancesLabel}
              </span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {ticket.electrodomesticos?.length || 0}
            </Badge>
          </div>
          {ticket.electrodomesticos && ticket.electrodomesticos.length > 0 && (
            <div className="ml-6 text-xs text-muted-foreground">
              {ticket.electrodomesticos.slice(0, 2).map((elec: any, index: number) => (
                <div key={elec.elec_id || index} className="truncate">
                  • {elec.elec_nombre_obj}
                </div>
              ))}
              {ticket.electrodomesticos.length > 2 && (
                <div className="text-xs text-muted-foreground italic">
                  + {ticket.electrodomesticos.length - 2} más
                </div>
              )}
            </div>
          )}
        </div>

        {/* Estado de entrega - Compacto */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground">{t.tickets.deliveryStatus}</span>
          </div>
          <Badge className={`${getDeliveryStatusColor(ticket.deliveryStatus)} text-xs`}>
            {ticket.deliveredCount}/{ticket.totalElectrodomesticos}
          </Badge>
        </div>

        {/* Estado de reparaciones - Compacto */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground">{t.tickets.repairStatus}</span>
          </div>
          <Badge variant="outline" className="text-xs bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20">
            {ticket.repairedCount}/{ticket.totalElectrodomesticos}
          </Badge>
        </div>

        {/* Fecha de creación */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 mt-auto">
          <Calendar className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">
            {format(new Date(ticket.tic_fecha), 'dd/MM/yyyy HH:mm', { locale: es })}
          </span>
        </div>

        {/* Acciones principales */}
        <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Button
            size="sm"
            onClick={() => onViewDetails(ticket)}
            className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Eye className="w-4 h-4 mr-1" />
            {t.common.view}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDeleteTicket(ticket.tic_id)}
            className="border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-200"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
