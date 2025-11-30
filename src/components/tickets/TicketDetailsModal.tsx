import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Phone, 
  Wrench, 
  Calendar, 
  FileText, 
  MapPin, 
  Hash,
  Settings,
  Clock,
  Truck,
  Package,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { useNavigate } from 'react-router-dom';
import { ApplianceLocationEditor } from './ApplianceLocationEditor';

interface TicketDetailsModalProps {
  ticket: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isLoading: boolean;
}

export const TicketDetailsModal: React.FC<TicketDetailsModalProps> = ({
  ticket,
  open,
  onOpenChange,
  isLoading
}) => {
  const { t } = useI18n();
  const navigate = useNavigate();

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

  const InfoCard = ({ title, icon: Icon, children }: any) => (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm sm:text-base flex items-center gap-2 text-card-foreground">
          <Icon className="w-4 h-4 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {children}
      </CardContent>
    </Card>
  );

  const InfoRow = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-start gap-2 text-xs sm:text-sm">
      {Icon && <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />}
      <span className="font-medium text-card-foreground min-w-[70px] sm:min-w-[80px] flex-shrink-0">{label}:</span>
      <span className="text-muted-foreground break-words">{value || t.common.notAvailable}</span>
    </div>
  );

  if (isLoading) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-background border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              <Skeleton className="h-6 w-48" />
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="bg-card border-border">
                <CardHeader>
                  <Skeleton className="h-5 w-32" />
                </CardHeader>
                <CardContent className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!ticket) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-background border-border w-[95vw] sm:w-full p-3 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-base sm:text-xl flex flex-wrap items-center gap-2 text-foreground">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
            <span className="truncate">{t.tickets.ticketDetailsTitle}{ticket.tic_id}</span>
            <Badge variant="outline" className="ml-auto bg-primary/10 text-primary border-primary/20 text-xs whitespace-nowrap">
              {ticket.tic_fecha ? format(new Date(ticket.tic_fecha), 'dd/MM/yyyy HH:mm', { locale: es }) : t.tickets.dateNotAvailable}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 h-auto">
            <TabsTrigger value="details" className="text-xs sm:text-sm py-2">{t.tickets.generalInfo}</TabsTrigger>
            <TabsTrigger value="status" className="text-xs sm:text-sm py-2">{t.common.status}</TabsTrigger>
            <TabsTrigger value="appliances" className="text-xs sm:text-sm py-2">{t.tickets.equipment}</TabsTrigger>
          </TabsList>

          {/* TAB: Detalles Generales */}
          <TabsContent value="details" className="space-y-4 sm:space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Información del Cliente */}
              <InfoCard title={t.tickets.clientInfo} icon={User}>
                <InfoRow 
                  label={t.tickets.name} 
                  value={ticket.cliente?.cli_nombre} 
                  icon={User}
                />
                <InfoRow 
                  label={t.tickets.idCard} 
                  value={ticket.cliente?.cli_cedula} 
                  icon={Hash}
                />
                <InfoRow 
                  label={t.tickets.phone} 
                  value={ticket.cliente?.cli_telefono} 
                  icon={Phone}
                />
                {ticket.cliente?.cli_telefono2 && (
                  <InfoRow 
                    label={t.tickets.phone2} 
                    value={ticket.cliente.cli_telefono2} 
                    icon={Phone}
                  />
                )}
                <Separator className="my-2" />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      onOpenChange(false);
                      navigate('/clients', { 
                        state: { 
                          openClientDetails: true,
                          clientId: ticket.cliente_id,
                          fromTicket: true,
                          ticketId: ticket.tic_id
                        } 
                      });
                    }}
                    className="w-full"
                  >
                    <User className="w-4 h-4 mr-2" />
                    {t.tickets.viewClient}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
              </InfoCard>

              {/* Información de la Reparación */}
              <InfoCard title={t.tickets.repairDetails} icon={Settings}>
                {ticket.repairs && ticket.repairs.length > 0 && (
                  <div className="mb-3 p-2 bg-primary/5 rounded border border-primary/10">
                    <span className="text-xs font-medium text-muted-foreground">Tipos de reparación:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {Array.from(new Set(ticket.repairs.map((r: any) => r.tipo_reparacion_id))).map((tipoId: any) => {
                        const repair = ticket.repairs.find((r: any) => r.tipo_reparacion_id === tipoId);
                        const tipoNombre = tipoId === 1 ? 'Presupuesto' : tipoId === 2 ? 'Reparación Completa' : 'Otro';
                        return (
                          <Badge key={tipoId} variant="secondary" className="text-xs">
                            {tipoNombre}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                )}
                <InfoRow 
                  label={t.tickets.startDateLabel} 
                  value={ticket.reparacion?.rep_fecha_inicio ? format(new Date(ticket.reparacion.rep_fecha_inicio), 'dd/MM/yyyy', { locale: es }) : null} 
                  icon={Calendar}
                />
                <InfoRow 
                  label={t.tickets.endDateLabel} 
                  value={ticket.reparacion?.rep_fecha_fin ? format(new Date(ticket.reparacion.rep_fecha_fin), 'dd/MM/yyyy', { locale: es }) : t.tickets.inProgress} 
                  icon={Clock}
                />
                {ticket.reparacion?.rep_falla_ec && (
                  <div className="pt-2">
                    <p className="text-xs sm:text-sm font-medium text-card-foreground mb-1">{t.tickets.faultFound}:</p>
                    <p className="text-xs sm:text-sm text-muted-foreground bg-muted/50 p-2 rounded border border-border">
                      {ticket.reparacion.rep_falla_ec}
                    </p>
                  </div>
                )}
              </InfoCard>
            </div>

            {/* Notas del Ticket */}
            <InfoCard title={t.tickets.ticketNotesTitle} icon={FileText}>
              {ticket.tic_note ? (
                <p className="text-xs sm:text-sm text-muted-foreground bg-muted/50 p-3 rounded border border-border whitespace-pre-wrap">
                  {ticket.tic_note}
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-muted-foreground italic">{t.tickets.noAdditionalNotes}</p>
              )}
              
              {ticket.creado_por && (
                <>
                  <Separator className="my-3" />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="w-3 h-3" />
                    <span>{t.tickets.createdBy}: {ticket.creado_por}</span>
                  </div>
                </>
              )}
            </InfoCard>
          </TabsContent>

          {/* TAB: Estado de Entregas y Reparaciones */}
          <TabsContent value="status" className="space-y-4 sm:space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Estado de Entregas */}
              <InfoCard title={t.tickets.deliveryStatus} icon={Truck}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-card-foreground">{t.common.status}:</span>
                    <Badge className={`${getDeliveryStatusColor(ticket.deliveryStatus)}`}>
                      {getDeliveryStatusText(ticket.deliveryStatus)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t.tickets.deliveredItems}:</span>
                    <Badge variant="outline">{ticket.deliveredCount} / {ticket.totalElectrodomesticos}</Badge>
                  </div>

                  {ticket.deliveries && ticket.deliveries.length > 0 && (
                    <div className="pt-2">
                      <p className="text-xs sm:text-sm font-medium text-card-foreground mb-2">Detalles:</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {ticket.deliveries.map((delivery: any, idx: number) => {
                          const elec = ticket.electrodomesticos.find((e: any) => e.elec_id === delivery.elec_id);
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                onOpenChange(false);
                                navigate('/deliveries', {
                                  state: {
                                    openDeliveryDetails: true,
                                    deliveryId: delivery.entrega_id,
                                    fromTicket: true,
                                    ticketId: ticket.tic_id
                                  }
                                });
                              }}
                              className="w-full text-left text-xs bg-muted/50 hover:bg-muted p-2 rounded border border-border transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <Package className="w-3 h-3 text-green-600 flex-shrink-0" />
                                <span className="font-medium">{elec?.elec_nombre_obj}</span>
                              </div>
                              <div className="text-muted-foreground">
                                {format(new Date(delivery.fecha_entrega), 'dd/MM/yyyy HH:mm', { locale: es })}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {ticket.deliveredCount > 0 && (
                    <>
                      <Separator />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          onOpenChange(false);
                          navigate('/deliveries', {
                            state: {
                              openDeliveryDetails: true,
                              deliveryId: ticket.deliveries[0]?.entrega_id,
                              fromTicket: true,
                              ticketId: ticket.tic_id,
                              allDeliveries: ticket.deliveries
                            }
                          });
                        }}
                        className="w-full"
                      >
                        <Truck className="w-4 h-4 mr-2" />
                        {t.tickets.viewDeliveries}
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </>
                  )}
                </div>
              </InfoCard>

              {/* Estado de Reparaciones */}
              <InfoCard title={t.tickets.repairStatus} icon={Settings}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t.tickets.itemsWithRepair}:</span>
                    <Badge variant="outline" className="bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20">
                      {ticket.repairedCount} / {ticket.totalElectrodomesticos}
                    </Badge>
                  </div>

                  {ticket.repairs && ticket.repairs.length > 0 && (
                    <div className="pt-2">
                      <p className="text-xs sm:text-sm font-medium text-card-foreground mb-2">Detalles:</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {ticket.repairs.map((repair: any, idx: number) => {
                          const elec = ticket.electrodomesticos.find((e: any) => e.elec_id === repair.elec_id);
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                onOpenChange(false);
                                navigate('/repairs', {
                                  state: {
                                    openRepairDetails: true,
                                    repairId: repair.detalle_id,
                                    fromTicket: true,
                                    ticketId: ticket.tic_id
                                  }
                                });
                              }}
                              className="w-full text-left text-xs bg-muted/50 hover:bg-muted p-2 rounded border border-border transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <CheckCircle2 className="w-3 h-3 text-blue-600 flex-shrink-0" />
                                <span className="font-medium">{elec?.elec_nombre_obj}</span>
                              </div>
                              {repair.falla_reparada && (
                                <p className="text-muted-foreground mb-1">{repair.falla_reparada}</p>
                              )}
                              {repair.costo_reparacion > 0 && (
                                <p className="text-muted-foreground">
                                  Costo: ${repair.costo_reparacion}
                                </p>
                              )}
                              <div className="text-muted-foreground">
                                {format(new Date(repair.fecha_reparacion), 'dd/MM/yyyy', { locale: es })}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {ticket.repairedCount > 0 && (
                    <>
                      <Separator />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          onOpenChange(false);
                          navigate('/repairs', {
                            state: {
                              openRepairDetails: true,
                              repairId: ticket.repairs[0]?.detalle_id,
                              fromTicket: true,
                              ticketId: ticket.tic_id,
                              allRepairs: ticket.repairs
                            }
                          });
                        }}
                        className="w-full"
                      >
                        <Wrench className="w-4 h-4 mr-2" />
                        {t.tickets.viewRepairs}
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </>
                  )}
                </div>
              </InfoCard>
            </div>
          </TabsContent>

          {/* TAB: Electrodomésticos */}
          <TabsContent value="appliances" className="space-y-4 sm:space-y-6 mt-4">
            {ticket.electrodomesticos && ticket.electrodomesticos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ticket.electrodomesticos.map((elec: any, index: number) => (
                  <Card key={elec.elec_id || index} className="bg-muted/30 border-border">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Wrench className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="font-medium text-card-foreground text-sm">{elec.elec_nombre_obj}</span>
                          </div>
                          <div className="flex gap-1 flex-wrap justify-end">
                            {elec.hasRepair && (
                              <Badge variant="outline" className="text-[10px] bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20">
                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                {t.tickets.withRepair}
                              </Badge>
                            )}
                            {elec.isDelivered && (
                              <Badge variant="outline" className="text-[10px] bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                                <Package className="w-3 h-3 mr-1" />
                                {t.common.completed}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <Separator />

                        <div className="space-y-2">
                          {elec.modelo && (
                            <InfoRow label={t.tickets.model} value={elec.modelo} icon={Hash} />
                          )}
                          {elec.elec_falla && (
                            <InfoRow label={t.tickets.reportedFaultLabel} value={elec.elec_falla} icon={FileText} />
                          )}
                          {elec.elec_ubicacion && (
                            <div className="pt-2">
                              <p className="text-xs font-medium text-muted-foreground mb-2">{t.tickets.location}:</p>
                              <ApplianceLocationEditor
                                applianceId={elec.elec_id}
                                currentLocation={elec.elec_ubicacion}
                                onLocationUpdated={() => window.location.reload()}
                              />
                            </div>
                          )}
                        </div>
                        
                        {elec.hasRepair && elec.repairDetails && (
                          <>
                            <Separator />
                            <div className="text-xs bg-blue-500/5 p-2 rounded border border-blue-500/20">
                              <p className="font-medium text-blue-700 dark:text-blue-400 mb-1">
                                {t.tickets.applianceDetails}:
                              </p>
                              {elec.repairDetails.falla_reparada && (
                                <p className="text-muted-foreground mb-1">
                                  • {elec.repairDetails.falla_reparada}
                                </p>
                              )}
                              {elec.repairDetails.costo_reparacion > 0 && (
                                <p className="text-muted-foreground">
                                  • Costo: ${elec.repairDetails.costo_reparacion}
                                </p>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <Wrench className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">{t.tickets.noAssociatedAppliances}</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
        {ticket.usuario_creador && (
          <>
            <Separator className="mt-4" />
            <div className="mt-3 text-xs text-muted-foreground flex items-center gap-2">
              <User className="w-3.5 h-3.5" />
              <span>{t.tickets.createdBy}: {ticket.usuario_creador.nombre} {ticket.usuario_creador.apellido}</span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
