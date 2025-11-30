
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Package, CheckCircle } from 'lucide-react';
import { TicketSearch } from '@/components/common/TicketSearch';
import { useCreateDelivery } from '@/hooks/useOptimizedDeliveries';
import { useI18n } from '@/contexts/I18nContext';
import { toast } from "sonner";

interface DeliveryFormProps {
  onSuccess?: () => void;
}

export function DeliveryForm({ onSuccess }: DeliveryFormProps) {
  const { t } = useI18n();
  const [selectedTicketId, setSelectedTicketId] = useState<string>('');
  const [deliveryNote, setDeliveryNote] = useState('');

  const createDeliveryMutation = useCreateDelivery();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedTicketId) {
      toast.error(t.deliveries.selectTicketRequired);
      return;
    }

    try {
      await createDeliveryMutation.mutateAsync({
        ticketId: parseInt(selectedTicketId),
        tic_note: deliveryNote
      });

      // Reset form
      setSelectedTicketId('');
      setDeliveryNote('');
      
      // Call onSuccess if provided
      onSuccess?.();
    } catch (error) {
      console.error('Error al registrar entrega:', error);
    }
  };

  const isLoading = createDeliveryMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-green-600" />
            {t.deliveries.selectTicketForDelivery}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              {t.deliveries.ticketToDeliver} *
            </label>
            <TicketSearch
              value={selectedTicketId}
              onValueChange={setSelectedTicketId}
              placeholder={t.deliveries.searchTicketPlaceholder}
              onlyCompleted={true}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {t.deliveries.onlyCompletedTicketsShown}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              {t.deliveries.deliveryNotes}
            </label>
            <Textarea
              value={deliveryNote}
              onChange={(e) => setDeliveryNote(e.target.value)}
              placeholder={t.deliveries.deliveryNotesPlaceholder}
              rows={3}
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">{t.deliveries.importantInfo}:</p>
                <ul className="mt-1 space-y-1 list-disc list-inside ml-2">
                  <li>{t.deliveries.automaticTimestamp}</li>
                  <li>{t.deliveries.warrantyInfo}</li>
                  <li>{t.deliveries.cannotUndoAction}</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4">
        <Button 
          type="submit" 
          disabled={!selectedTicketId || isLoading}
          className="min-w-[140px]"
        >
          {isLoading ? (
            <>
              <Package className="w-4 h-4 mr-2 animate-spin" />
              {t.deliveries.registering}...
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              {t.deliveries.registerDelivery}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
