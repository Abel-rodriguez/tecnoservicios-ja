import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Calendar, User, Package } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface CompactDeliveryListProps {
  entregas: any[];
  onViewDetails: (entrega: any) => void;
}

export function CompactDeliveryList({
  entregas,
  onViewDetails
}: CompactDeliveryListProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-2">
      {entregas.map((entrega, index) => (
        <div
          key={entrega.tic_id}
          className={cn(
            "list-item-fade group flex items-center justify-between p-3 bg-card border border-border rounded-lg",
            "hover:bg-accent/50 transition-all duration-200 cursor-pointer"
          )}
          style={{ animationDelay: `${index * 0.05}s` }}
          onClick={() => onViewDetails(entrega)}
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-card-foreground">
                Ticket #{entrega.tic_id}
              </h3>
              <Badge 
                variant={entrega.estado_pago === 'Pagado' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {entrega.estado_pago || t.deliveries.pending}
              </Badge>
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
              <span className="truncate max-w-[150px]">
                  {entrega.cliente?.cli_nombre || 'Cliente no disponible'}
                </span>
              </div>
              {entrega.fecha_entrega && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{format(new Date(entrega.fecha_entrega), 'dd/MM/yyyy', { locale: es })}</span>
                  </div>
                </>
              )}
              {entrega.electrodomesticos && entrega.electrodomesticos.length > 0 && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Package className="w-3 h-3" />
                    <span>{entrega.electrodomesticos.length} {t.deliveries.items}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(entrega);
              }}
              className="h-8 w-8 p-0 hover:bg-primary/10"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
