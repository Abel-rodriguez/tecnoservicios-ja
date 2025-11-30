
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { TicketForm } from '@/components/tickets/TicketForm';
import { Ticket } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface CreateTicketModalProps {
  clientId: number;
}

export function CreateTicketModal({ clientId }: CreateTicketModalProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Ticket className="h-4 w-4 mr-2" />
          {t.clients.createTicket}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.tickets.newTicket}</DialogTitle>
        </DialogHeader>
        <TicketForm 
          preselectedClientId={clientId}
          onSuccess={handleSuccess}
        />
      </DialogContent>
    </Dialog>
  );
}
