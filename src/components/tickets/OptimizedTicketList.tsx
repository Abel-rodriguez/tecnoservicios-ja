
import React, { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Eye, Trash2, Calendar, User, Wrench, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';

interface TicketListProps {
  tickets: any[];
  onViewDetails: (ticket: any) => void;
  onDeleteTicket: (ticketId: number) => void;
  isLoading: boolean;
}

const TicketCard = memo(({ ticket, onViewDetails, onDeleteTicket }: any) => {
  const { t } = useI18n();
  
  return (
    <Card className="bg-card border-border hover:bg-accent/50 transition-colors duration-200">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg text-card-foreground flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Ticket #{ticket.tic_id}
          </CardTitle>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            {format(new Date(ticket.tic_fecha), 'dd/MM/yyyy', { locale: es })}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Cliente */}
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-card-foreground">
            {ticket.cliente?.cli_nombre || t.tickets.clientNotAvailable}
          </span>
          {ticket.cliente?.cli_cedula && (
            <Badge variant="secondary" className="text-xs bg-secondary/50 text-secondary-foreground">
              {ticket.cliente.cli_cedula}
            </Badge>
          )}
        </div>

        {/* Electrodomésticos */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Wrench className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-card-foreground">
              {t.tickets.appliancesLabel} ({ticket.electrodomesticos?.length || 0}):
            </span>
          </div>
          {ticket.electrodomesticos && ticket.electrodomesticos.length > 0 ? (
            <div className="ml-6 space-y-1">
              {ticket.electrodomesticos.map((elec: any, index: number) => (
                <div key={elec.elec_id || index} className="text-sm text-muted-foreground">
                  • {elec.elec_nombre_obj}
                  {elec.modelo && <span className="text-xs ml-2">({elec.modelo})</span>}
                </div>
              ))}
            </div>
          ) : (
            <div className="ml-6 text-sm text-muted-foreground italic">
              {t.tickets.noAssociatedAppliances}
            </div>
          )}
        </div>

        {/* Falla de reparación */}
        {ticket.reparacion?.rep_falla_ec && (
          <div className="text-sm">
            <p className="text-muted-foreground line-clamp-2">
              <strong className="text-card-foreground">{t.tickets.faultLabel}</strong> {ticket.reparacion.rep_falla_ec}
            </p>
          </div>
        )}

        {/* Fechas de reparación */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {ticket.reparacion?.rep_fecha_inicio ? (
            <span>
              {t.tickets.startLabel} {format(new Date(ticket.reparacion.rep_fecha_inicio), 'dd/MM/yyyy')}
              {ticket.reparacion.rep_fecha_fin && (
                <span className="ml-2">
                  - {t.tickets.endLabel} {format(new Date(ticket.reparacion.rep_fecha_fin), 'dd/MM/yyyy')}
                </span>
              )}
            </span>
          ) : (
            <span>{t.tickets.noRepairDates}</span>
          )}
        </div>

        {/* Notas */}
        {ticket.tic_note && (
          <div className="text-sm">
            <p className="text-muted-foreground line-clamp-2">
              <strong className="text-card-foreground">{t.tickets.noteLabel}</strong> {ticket.tic_note}
            </p>
          </div>
        )}

        {/* Acciones */}
        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            onClick={() => onViewDetails(ticket)}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Eye className="w-4 h-4 mr-1" />
            {t.common.view}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDeleteTicket(ticket.tic_id)}
            className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
});

TicketCard.displayName = 'TicketCard';

const OptimizedTicketList: React.FC<TicketListProps> = memo(({ 
  tickets, 
  onViewDetails, 
  onDeleteTicket, 
  isLoading 
}) => {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="bg-card border-border">
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex gap-2 pt-2">
                <Skeleton className="h-8 flex-1" />
                <Skeleton className="h-8 w-16" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="text-center py-8">
        <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-card-foreground mb-2">
          {t.tickets.noTicketsAvailable}
        </h3>
        <p className="text-muted-foreground">
          {t.tickets.createFirstTicket}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.tic_id}
          ticket={ticket}
          onViewDetails={onViewDetails}
          onDeleteTicket={onDeleteTicket}
        />
      ))}
    </div>
  );
});

OptimizedTicketList.displayName = 'OptimizedTicketList';

export { OptimizedTicketList };
