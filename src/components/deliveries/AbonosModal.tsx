import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { 
  DollarSign, 
  Calendar, 
  User,
  Plus,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';
import { useAbonosEntrega, useCreateAbono } from '@/hooks/useAbonos';
import { useEntregaPaymentStatus } from '@/hooks/useEntregaPaymentStatus';
import { toast } from 'sonner';

interface AbonosModalProps {
  entregaId: number;
  elecId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AbonosModal({ entregaId, elecId, open, onOpenChange }: AbonosModalProps) {
  const { t } = useI18n();
  const [montoAbono, setMontoAbono] = useState('');
  const [notasAbono, setNotasAbono] = useState('');
  const [showForm, setShowForm] = useState(false);
  
  const { data: abonos = [], isLoading: loadingAbonos } = useAbonosEntrega(entregaId);
  const { data: paymentStatus } = useEntregaPaymentStatus(entregaId, elecId);
  const createAbonoMutation = useCreateAbono();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const monto = parseFloat(montoAbono);
    
    if (!monto || monto <= 0) {
      toast.error(t.deliveries.amountMustBePositive);
      return;
    }
    
    if (paymentStatus && monto > paymentStatus.montoPendiente) {
      toast.error(t.deliveries.amountExceedsPending);
      return;
    }
    
    try {
      await createAbonoMutation.mutateAsync({
        entrega_id: entregaId,
        elec_id: elecId,
        monto_abonado: monto,
        notas: notasAbono || undefined,
      });
      
      setMontoAbono('');
      setNotasAbono('');
      setShowForm(false);
    } catch (error) {
      console.error('Error al registrar abono:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            {t.deliveries.abonosTitle}
          </DialogTitle>
        </DialogHeader>

        {/* Balance Summary */}
        {paymentStatus && (
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">{t.deliveries.totalCost}</Label>
                  <p className="text-2xl font-bold">${paymentStatus.costoTotal.toFixed(2)}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">{t.deliveries.paidAmount}</Label>
                  <p className="text-2xl font-bold text-primary">${paymentStatus.totalPagado.toFixed(2)}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">{t.deliveries.pendingAmount}</Label>
                  <p className="text-2xl font-bold text-foreground">${paymentStatus.montoPendiente.toFixed(2)}</p>
                </div>
              </div>
              
              {paymentStatus.estaPagadoCompleto ? (
                <Badge className="mt-4" variant="default">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {t.deliveries.fullyPaid}
                </Badge>
              ) : (
                <Badge variant="secondary" className="mt-4">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  {t.deliveries.paying}
                </Badge>
              )}
            </CardContent>
          </Card>
        )}

        {/* Add Abono Button - Disabled when fully paid */}
        {paymentStatus && !paymentStatus.estaPagadoCompleto && !showForm && (
          <Button onClick={() => setShowForm(true)} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            {t.deliveries.newInstallment}
          </Button>
        )}

        {/* Add Abono Form */}
        {showForm && (
          <Card>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="monto">{t.deliveries.installmentAmount} *</Label>
                  <Input
                    id="monto"
                    type="number"
                    step="0.01"
                    min="0"
                    max={paymentStatus?.montoPendiente}
                    value={montoAbono}
                    onChange={(e) => setMontoAbono(e.target.value)}
                    placeholder="0.00"
                    required
                  />
                  {paymentStatus && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {t.deliveries.maxAmount}: ${paymentStatus.montoPendiente.toFixed(2)}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="notas">{t.deliveries.installmentNotesOptional}</Label>
                  <Textarea
                    id="notas"
                    value={notasAbono}
                    onChange={(e) => setNotasAbono(e.target.value)}
                    placeholder={t.deliveries.installmentNotesPlaceholder}
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setMontoAbono('');
                      setNotasAbono('');
                    }}
                  >
                    {t.common.cancel}
                  </Button>
                  <Button
                    type="submit"
                    disabled={createAbonoMutation.isPending}
                    className="flex-1"
                  >
                    {createAbonoMutation.isPending ? t.deliveries.registering : t.deliveries.registerInstallment}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Abonos List */}
        <div className="space-y-4">
          <h3 className="font-semibold">{t.deliveries.abonosHistory}</h3>
          
          {loadingAbonos ? (
            <div className="text-center py-8 text-muted-foreground">
              {t.deliveries.loadingInstallments}
            </div>
          ) : abonos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{t.deliveries.noInstallmentsRegistered}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {abonos.map((abono: any) => (
                <Card key={abono.abono_id}>
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="font-bold text-lg">${parseFloat(abono.monto_abonado).toFixed(2)}</span>
                      </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {format(new Date(abono.fecha_abono), 'PPP p', { locale: es })}
                        </div>
                        
                        {abono.profiles && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="h-4 w-4" />
                            {abono.profiles.nombre} {abono.profiles.apellido}
                          </div>
                        )}
                        
                        {abono.notas && (
                          <p className="text-sm text-muted-foreground mt-2 p-2 bg-muted rounded">
                            {abono.notas}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
