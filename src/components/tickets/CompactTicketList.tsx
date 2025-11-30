import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Calendar, User, Package, CheckCircle2 } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface CompactTicketListProps {
  tickets: any[];
  onViewDetails: (ticket: any) => void;
}

export function CompactTicketList({
  tickets,
  onViewDetails
}: CompactTicketListProps) {
  const { t } = useI18n();

  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case 'fullyDelivered':
        return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20';
      case 'partiallyDelivered':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="space-y-2">
      {tickets.map((ticket) => {
        const deliveryStatus = ticket.deliveryStatus || 'notDelivered';
        const totalElectrodomesticos = ticket.totalElectrodomesticos || 0;
        const deliveredCount = ticket.deliveredCount || 0;
        const repairedCount = ticket.repairedCount || 0;

        return (
          <div
            key={ticket.tic_id}
            className={cn(
              "group flex items-center justify-between p-3 bg-card border rounded-lg",
              "hover:bg-accent/50 transition-all duration-200 cursor-pointer"
            )}
            onClick={() => onViewDetails(ticket)}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-card-foreground">
                  Ticket #{ticket.tic_id}
                </h3>
                {deliveryStatus !== 'notDelivered' && (
                  <Badge className={cn("text-xs", getDeliveryStatusColor(deliveryStatus))}>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    {deliveredCount}/{totalElectrodomesticos}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
                {ticket.cliente && (
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span className="truncate max-w-[150px]">{ticket.cliente.cli_nombre}</span>
                  </div>
                )}
                
                {ticket.tic_fecha && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{format(new Date(ticket.tic_fecha), 'dd/MM/yyyy', { locale: es })}</span>
                    </div>
                  </>
                )}
                
                {totalElectrodomesticos > 0 && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      <span>{totalElectrodomesticos} items</span>
                    </div>
                  </>
                )}
              </div>

              {/* Progress indicators */}
              {totalElectrodomesticos > 0 && (
                <div className="flex gap-2 mt-2">
                  {deliveredCount > 0 && (
                    <Badge variant="outline" className="text-xs">
                      Entregado: {deliveredCount}/{totalElectrodomesticos}
                    </Badge>
                  )}
                  {repairedCount > 0 && (
                    <Badge variant="outline" className="text-xs">
                      Reparado: {repairedCount}/{totalElectrodomesticos}
                    </Badge>
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDetails(ticket);
                }}
                className="h-8 w-8 p-0 hover:bg-primary/10"
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
