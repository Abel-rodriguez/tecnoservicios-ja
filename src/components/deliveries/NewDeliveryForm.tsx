import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, Package, DollarSign, Calendar, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { TicketSearch } from '@/components/common/TicketSearch';
import { useTicketElectrodomesticos, useEntregasExistentes, useCreateEntregasIndividuales } from '@/hooks/useEntregasIndividuales';
import { useEntregasConEstadoPago } from '@/hooks/useEntregaPaymentStatus';
import { useReparacionCostos } from '@/hooks/useReparacionCostos';
import { supabase } from '@/integrations/supabase/client';
import { useQueryClient } from '@tanstack/react-query';
import { useI18n } from '@/contexts/I18nContext';
import { toast } from 'sonner';

interface NewDeliveryFormProps {
  onSuccess?: () => void;
}

export function NewDeliveryForm({ onSuccess }: NewDeliveryFormProps) {
  const { t } = useI18n();
  const [selectedTicketId, setSelectedTicketId] = useState<string>('');
  const [selectedAppliances, setSelectedAppliances] = useState<number[]>([]);
  const [appliancePayments, setAppliancePayments] = useState<Record<number, number>>({});
  const [applianceNotes, setApplianceNotes] = useState<Record<number, string>>({});
  const [receivedBy, setReceivedBy] = useState('');

  const { data: ticketAppliances = [], isLoading: loadingAppliances } = useTicketElectrodomesticos(
    selectedTicketId ? parseInt(selectedTicketId) : undefined
  );
  
  const { data: existingDeliveries = [] } = useEntregasExistentes(
    selectedTicketId ? parseInt(selectedTicketId) : undefined
  );

  const { data: entregasConEstado = [] } = useEntregasConEstadoPago();

  const { data: costos } = useReparacionCostos(
    selectedTicketId ? parseInt(selectedTicketId) : undefined
  );

  const createEntregas = useCreateEntregasIndividuales();

  // Electrodomésticos disponibles para nueva entrega (no entregados)
  const availableAppliances = ticketAppliances.filter(item => {
    const entregaExistente = entregasConEstado.find(
      (e: any) => e.elec_id === item.elec_id && e.ticket_id === parseInt(selectedTicketId || '0')
    );
    // Solo disponible si no existe entrega
    return !entregaExistente;
  });

  // Electrodomésticos que están siendo abonados
  const abonosAppliances = ticketAppliances.filter(item => {
    const entregaExistente = entregasConEstado.find(
      (e: any) => e.elec_id === item.elec_id && e.ticket_id === parseInt(selectedTicketId || '0')
    );
    // Está siendo abonado si existe entrega pero no está completamente pagado
    return entregaExistente && !entregaExistente.paymentStatus?.estaPagadoCompleto;
  });

  const handleApplianceToggle = (elecId: number, checked: boolean) => {
    if (checked) {
      setSelectedAppliances(prev => [...prev, elecId]);
      
      // Si el costo de reparación es 0, establecer automáticamente el pago en 0
      const costoReparacion = costos?.costos.find(c => c.elec_id === elecId)?.costo_reparacion || 0;
      if (costoReparacion === 0) {
        setAppliancePayments(prev => ({
          ...prev,
          [elecId]: 0
        }));
      }
    } else {
      setSelectedAppliances(prev => prev.filter(id => id !== elecId));
      // Limpiar datos del electrodoméstico deseleccionado
      setAppliancePayments(prev => {
        const newPayments = { ...prev };
        delete newPayments[elecId];
        return newPayments;
      });
      setApplianceNotes(prev => {
        const newNotes = { ...prev };
        delete newNotes[elecId];
        return newNotes;
      });
    }
  };

  const handlePaymentChange = (elecId: number, amount: string) => {
    // Si el input está vacío, remover el valor del estado
    if (amount === '') {
      setAppliancePayments(prev => {
        const newPayments = { ...prev };
        delete newPayments[elecId];
        return newPayments;
      });
      return;
    }
    
    const numericAmount = parseFloat(amount);
    
    // Si no es un número válido, no hacer nada
    if (isNaN(numericAmount)) {
      return;
    }
    
    // Obtener el costo de reparación para este electrodoméstico
    const costoReparacion = costos?.costos.find(c => c.elec_id === elecId)?.costo_reparacion || 0;
    
    if (numericAmount > costoReparacion) {
      toast.error(`El monto no puede ser mayor al costo de reparación ($${costoReparacion.toFixed(2)})`);
      return;
    }
    
    setAppliancePayments(prev => ({
      ...prev,
      [elecId]: numericAmount
    }));
  };

  const handleNotesChange = (elecId: number, notes: string) => {
    setApplianceNotes(prev => ({
      ...prev,
      [elecId]: notes
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedTicketId) {
      toast.error(t.deliveries.mustSelectTicket);
      return;
    }

    if (selectedAppliances.length === 0) {
      toast.error(t.deliveries.mustSelectAppliance);
      return;
    }

    // Validar que todos los electrodomésticos seleccionados tengan monto definido
    // Para entregas gratuitas (costo 0), el monto debe ser 0
    const hasInvalidPayments = selectedAppliances.some(elecId => {
      const costoReparacion = costos?.costos.find(c => c.elec_id === elecId)?.costo_reparacion || 0;
      const montoPagado = appliancePayments[elecId];
      
      // Si es gratuito, debe tener monto 0 automático
      if (costoReparacion === 0) {
        return montoPagado !== 0;
      }
      
      // Si no es gratuito, debe tener un monto válido
      return montoPagado === undefined || montoPagado === null || montoPagado < 0;
    });

    if (hasInvalidPayments) {
      toast.error(t.deliveries.mustEnterValidAmount);
      return;
    }

    const electrodomesticos = selectedAppliances.map(elecId => {
      const costoReparacion = costos?.costos.find(c => c.elec_id === elecId)?.costo_reparacion || 0;
      const montoPagado = appliancePayments[elecId];
      const estaPagadoCompleto = montoPagado >= costoReparacion;
      
      return {
        elec_id: elecId,
        monto_pagado: montoPagado,
        notas: applianceNotes[elecId],
        recibido_por: receivedBy,
        // Solo establecer fecha de garantía si está pagado completamente
        fecha_vencimiento_garantia: estaPagadoCompleto 
          ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
          : null,
      };
    });

    try {
      await createEntregas.mutateAsync({
        ticketId: parseInt(selectedTicketId),
        electrodomesticos,
      });

      // Limpiar formulario
      setSelectedTicketId('');
      setSelectedAppliances([]);
      setAppliancePayments({});
      setApplianceNotes({});
      setReceivedBy('');
      
      onSuccess?.();
    } catch (error) {
      console.error('Error creating deliveries:', error);
    }
  };

  const totalAmount = selectedAppliances.reduce(
    (sum, elecId) => sum + (appliancePayments[elecId] || 0),
    0
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          {t.deliveries.registerNewDelivery}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Selección de Ticket */}
          <div className="space-y-2">
            <Label htmlFor="ticket">{t.deliveries.ticketToDeliver}</Label>
            <TicketSearch
              value={selectedTicketId}
              onValueChange={setSelectedTicketId}
              placeholder={t.deliveries.searchTicketPlaceholder}
              onlyCompleted={true}
            />
          </div>

          {/* Información de electrodomésticos */}
          {selectedTicketId && (
            <>
              {loadingAppliances ? (
                <div className="text-center py-4 text-muted-foreground">
                  {t.deliveries.loadingAppliances}
                </div>
              ) : availableAppliances.length === 0 && abonosAppliances.length === 0 ? (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {existingDeliveries.length > 0 
                      ? t.deliveries.allAppliancesDelivered
                      : t.deliveries.noAppliancesAvailable
                    }
                  </AlertDescription>
                </Alert>
              ) : (
                <>
                  {/* Electrodomésticos disponibles para nueva entrega */}
                  {availableAppliances.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="text-base font-medium">
                          {t.deliveries.availableAppliances}
                        </Label>
                        <Badge variant="secondary">
                          {availableAppliances.length} {t.deliveries.available}
                        </Badge>
                      </div>

                      <ScrollArea className="max-h-[400px]">
                        <div className="space-y-4 pr-4">
                          {availableAppliances.map((item) => {
                            const appliance = item.electrodomestico;
                            const isSelected = selectedAppliances.includes(appliance.elec_id);
                            
                            return (
                              <Card key={appliance.elec_id} className={`transition-colors ${isSelected ? 'ring-2 ring-primary' : ''}`}>
                                <CardContent className="pt-4">
                                  <div className="space-y-4">
                                    {/* Header del electrodoméstico */}
                                    <div className="flex items-start justify-between">
                                      <div className="flex items-center space-x-3">
                                        <Checkbox
                                          id={`appliance-${appliance.elec_id}`}
                                          checked={isSelected}
                                          onCheckedChange={(checked) => 
                                            handleApplianceToggle(appliance.elec_id, checked as boolean)
                                          }
                                        />
                                        <div>
                                          <h4 className="font-medium">{appliance.elec_nombre_obj}</h4>
                                          <div className="text-sm text-muted-foreground space-y-1">
                                            {appliance.modelo && <p>{t.deliveries.model}: {appliance.modelo}</p>}
                                            {appliance.elec_ubicacion && <p>{t.deliveries.location}: {appliance.elec_ubicacion}</p>}
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Campos de pago y notas si está seleccionado */}
                                    {isSelected && (() => {
                                      const costoReparacion = costos?.costos.find(c => c.elec_id === appliance.elec_id)?.costo_reparacion || 0;
                                      const esGratuito = costoReparacion === 0;
                                      
                                      return (
                                        <div className="ml-7 space-y-4 border-l-2 border-primary/20 pl-4">
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {!esGratuito && (
                                              <div className="space-y-2">
                                                <Label className="flex items-center gap-2">
                                                  <DollarSign className="h-4 w-4" />
                                                  {t.deliveries.amountPaid}
                                                </Label>
                                                <Input
                                                  type="number"
                                                  step="0.01"
                                                  min="0"
                                                  max={costoReparacion}
                                                  placeholder="0.00"
                                                  value={appliancePayments[appliance.elec_id] !== undefined ? appliancePayments[appliance.elec_id] : ''}
                                                  onChange={(e) => handlePaymentChange(appliance.elec_id, e.target.value)}
                                                />
                                                <p className="text-xs text-muted-foreground">
                                                  Costo reparación: ${costoReparacion.toFixed(2)}
                                                </p>
                                              </div>
                                            )}
                                            
                                            {esGratuito && (
                                              <div className="space-y-2">
                                                <Label className="flex items-center gap-2">
                                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                                  Entrega sin costo
                                                </Label>
                                                <p className="text-sm text-muted-foreground">
                                                  Este electrodoméstico no tiene costo de reparación
                                                </p>
                                              </div>
                                            )}

                                            <div className="space-y-2">
                                              <Label>{t.deliveries.deliveryNotes}</Label>
                                              <Textarea
                                                placeholder={t.deliveries.deliveryObservations}
                                                value={applianceNotes[appliance.elec_id] || ''}
                                                onChange={(e) => handleNotesChange(appliance.elec_id, e.target.value)}
                                                rows={2}
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </ScrollArea>
                    </div>
                  )}

                  {/* Electrodomésticos siendo abonados */}
                  {abonosAppliances.length > 0 && (
                    <div className={availableAppliances.length > 0 ? "mt-6" : ""}>
                      <div className="flex items-center gap-2 mb-4">
                        <AlertCircle className="h-5 w-5 text-amber-600" />
                        <h3 className="font-semibold">Electrodomésticos en Proceso de Pago</h3>
                      </div>
                      <ScrollArea className="max-h-[300px]">
                        <div className="space-y-3 pr-4">
                          {abonosAppliances.map((item) => {
                            const appliance = item.electrodomestico;
                            const entregaExistente = entregasConEstado.find(
                              (e: any) => e.elec_id === appliance.elec_id && e.ticket_id === parseInt(selectedTicketId || '0')
                            );
                            
                            return (
                              <Card key={appliance.elec_id} className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/20">
                                <CardContent className="p-4">
                                  <div className="space-y-3">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                          <Package className="h-4 w-4 text-amber-600" />
                                          <h4 className="font-semibold">{appliance.elec_nombre_obj}</h4>
                                          <Badge variant="outline" className="border-amber-600 text-amber-600">
                                            Abonando
                                          </Badge>
                                        </div>
                                        {appliance.modelo && (
                                          <p className="text-sm text-muted-foreground">Modelo: {appliance.modelo}</p>
                                        )}
                                      </div>
                                    </div>

                                    {entregaExistente?.paymentStatus && (
                                      <div className="space-y-2 pt-2 border-t">
                                        <div className="flex justify-between text-sm">
                                          <span className="text-muted-foreground">Pagado:</span>
                                          <span className="font-medium">
                                            ${entregaExistente.paymentStatus.totalPagado.toFixed(2)} / ${entregaExistente.paymentStatus.costoTotal.toFixed(2)}
                                          </span>
                                        </div>
                                        <Progress value={entregaExistente.paymentStatus.porcentajePagado} className="h-2" />
                                        <div className="flex justify-between text-xs text-muted-foreground">
                                          <span>Pendiente: ${entregaExistente.paymentStatus.montoPendiente.toFixed(2)}</span>
                                          <span>{entregaExistente.paymentStatus.porcentajePagado.toFixed(0)}%</span>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </ScrollArea>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* Información adicional */}
          {selectedAppliances.length > 0 && (
            <>
              <Separator />
              
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t.deliveries.receivedByOptional}</Label>
                    <Input
                      placeholder={t.deliveries.whoReceives}
                      value={receivedBy}
                      onChange={(e) => setReceivedBy(e.target.value)}
                    />
                  </div>

                {/* Resumen */}
                <Card className="bg-muted/50">
                  <CardContent className="pt-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{t.deliveries.appliancesToDeliver}</span>
                        <Badge>{selectedAppliances.length}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{t.deliveries.totalToPay}</span>
                        <span className="text-lg font-bold">${totalAmount.toFixed(2)}</span>
                      </div>
                      {selectedAppliances.every(elecId => {
                        const costoReparacion = costos?.costos.find(c => c.elec_id === elecId)?.costo_reparacion || 0;
                        return appliancePayments[elecId] >= costoReparacion;
                      }) && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {t.deliveries.warrantyValidUntil} {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          <Separator />

          <div className="flex gap-3">
            <Button 
              type="submit" 
              disabled={!selectedTicketId || selectedAppliances.length === 0 || createEntregas.isPending}
              className="flex-1"
            >
              {createEntregas.isPending ? t.deliveries.registering : t.deliveries.registerDelivery}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}