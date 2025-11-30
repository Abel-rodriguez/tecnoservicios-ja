
import React, { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Calendar, User, Settings, Phone, MapPin } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface OptimizedDeliveryListProps {
  entregas: any[];
  onViewDetails: (entrega: any) => void;
  isLoading: boolean;
  searchTerm: string;
  sortBy: string;
}

export function OptimizedDeliveryList({ 
  entregas, 
  onViewDetails, 
  isLoading, 
  searchTerm,
  sortBy 
}: OptimizedDeliveryListProps) {
  const { t } = useI18n();
  
  const filteredAndSortedEntregas = useMemo(() => {
    let filtered = entregas.filter((entrega: any) => {
      const searchLower = searchTerm.toLowerCase();
      
      // Search in client name
      if (entrega.cliente?.cli_nombre?.toLowerCase().includes(searchLower)) return true;
      
      // Search in ticket ID
      if (entrega.tic_id.toString().includes(searchTerm)) return true;
      
      // Search in any appliance name
      if (entrega.ticket_electrodomesticos?.some((te: any) => 
        te.electrodomestico?.elec_nombre_obj?.toLowerCase().includes(searchLower)
      )) return true;
      
      return false;
    });

    filtered.sort((a: any, b: any) => {
      switch (sortBy) {
        case 'fecha_asc':
          return new Date(a.reparacion?.rep_fecha_fin || 0).getTime() - new Date(b.reparacion?.rep_fecha_fin || 0).getTime();
        case 'fecha_desc':
          return new Date(b.reparacion?.rep_fecha_fin || 0).getTime() - new Date(a.reparacion?.rep_fecha_fin || 0).getTime();
        case 'cliente':
          return (a.cliente?.cli_nombre || '').localeCompare(b.cliente?.cli_nombre || '');
        case 'ticket':
          return a.tic_id - b.tic_id;
        default:
          return 0;
      }
    });

    return filtered;
  }, [entregas, searchTerm, sortBy]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(4)].map((_, index) => (
          <Card key={index} className="animate-pulse">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
                <div className="h-3 bg-muted rounded w-2/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (filteredAndSortedEntregas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <Settings className="w-12 h-12 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-card-foreground mb-2">
          {t.deliveries.noDeliveriesAvailable}
        </h3>
        <p className="text-muted-foreground">
          {searchTerm 
            ? t.deliveries.noDeliveriesFoundSearch
            : t.deliveries.noDeliveriesRegistered}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredAndSortedEntregas.map((entrega) => {
        const isDelivered = entrega.tic_note?.includes('[ENTREGADO]');
        
        return (
          <Card key={entrega.tic_id} className="border border-border hover:shadow-md transition-all duration-200">
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 space-y-3">
                  {/* Header */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-semibold text-lg">
                      {t.deliveries.ticketNumber} #{entrega.tic_id}
                    </h3>
                    <Badge 
                      variant={isDelivered ? "default" : "secondary"}
                      className={isDelivered 
                        ? "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800" 
                        : "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800"
                      }
                    >
                      {isDelivered ? t.deliveries.delivered : t.deliveries.readyForDelivery}
                    </Badge>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">
                          {entrega.cliente?.cli_nombre || t.common.notSpecified}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          CI: {entrega.cliente?.cli_cedula || 'N/A'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">
                          {entrega.cliente?.cli_telefono || t.common.notSpecified}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Equipment */}
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-muted-foreground" />
                    <div className="flex-1">
                      {entrega.ticket_electrodomesticos && entrega.ticket_electrodomesticos.length > 0 ? (
                        <div>
                          {entrega.ticket_electrodomesticos.length === 1 ? (
                            <div>
                              <p className="font-medium">
                                {entrega.ticket_electrodomesticos[0].electrodomestico?.elec_nombre_obj || t.common.notSpecified}
                              </p>
                              {entrega.ticket_electrodomesticos[0].electrodomestico?.elec_ubicacion && (
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {entrega.ticket_electrodomesticos[0].electrodomestico.elec_ubicacion}
                                </p>
                              )}
                            </div>
                          ) : (
                            <div>
                              <p className="font-medium flex items-center gap-2">
                                 {entrega.ticket_electrodomesticos.length} {t.equipment.equipmentList}
                                <Badge variant="outline" className="text-xs">
                                  {entrega.ticket_electrodomesticos.length} {t.deliveries.items}
                                </Badge>
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {entrega.ticket_electrodomesticos.slice(0, 2).map((te: any) => 
                                  te.electrodomestico?.elec_nombre_obj
                                ).filter(Boolean).join(', ')}
                                {entrega.ticket_electrodomesticos.length > 2 && '...'}
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="font-medium text-muted-foreground">
                          {t.common.notSpecified}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {t.deliveries.completed}: {entrega.reparacion?.rep_fecha_fin ? 
                        new Date(entrega.reparacion.rep_fecha_fin).toLocaleDateString('es-CO') : 
                        t.common.notSpecified}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex lg:flex-col">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onViewDetails(entrega)}
                    className="w-full lg:w-auto"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {t.common.viewDetails}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
