import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, Calendar, MapPin, User, FileText, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface ClientDetailsModalProps {
  client: any;
  isOpen: boolean;
  onClose: () => void;
  fromTicket?: boolean;
  ticketId?: number | null;
  onBackToTicket?: () => void;
}

export const ClientDetailsModal: React.FC<ClientDetailsModalProps> = ({
  client,
  isOpen,
  onClose,
  fromTicket,
  ticketId,
  onBackToTicket,
}) => {
  const { t } = useI18n();

  if (!client) return null;

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePhoneCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleEmail = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] sm:w-full max-w-2xl p-3 sm:p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-lg sm:text-xl font-bold pr-8">
                {client.cli_nombre}
              </DialogTitle>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {t.clients.clientDetails}
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Main Information Card */}
          <Card>
            <CardContent className="p-3 sm:p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Información general
                </h3>
                <Badge variant="secondary" className="text-xs">
                  #{client.cliente_id}
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{t.clients.cedula}</p>
                  <p className="font-medium font-mono">
                    {client.cli_cedula?.toLocaleString() || 'N/A'}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{t.clients.registerDate}</p>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <p className="font-medium text-xs">
                      {formatDate(client.cli_fecha_registro)}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information Card */}
          <Card>
            <CardContent className="p-3 sm:p-4 space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Contacto
              </h3>

              <div className="space-y-3">
                {client.cli_telefono && (
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">{t.clients.telefono}</p>
                        <p className="font-medium font-mono text-sm truncate">
                          {client.cli_telefono}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handlePhoneCall(client.cli_telefono)}
                      className="flex-shrink-0 h-8"
                    >
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                )}

                {client.cli_telefono2 && (
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">{t.clients.telefono} 2</p>
                        <p className="font-medium font-mono text-sm truncate">
                          {client.cli_telefono2}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handlePhoneCall(client.cli_telefono2)}
                      className="flex-shrink-0 h-8"
                    >
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                )}

                {client.cli_email && (
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="font-medium text-sm truncate">
                          {client.cli_email}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEmail(client.cli_email)}
                      className="flex-shrink-0 h-8"
                    >
                      <Mail className="h-3 w-3" />
                    </Button>
                  </div>
                )}

                {client.cli_direccion && (
                  <div className="p-2 bg-muted/50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">Dirección</p>
                        <p className="font-medium text-sm break-words">
                          {client.cli_direccion}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Notes */}
          {client.cli_notas && (
            <Card>
              <CardContent className="p-3 sm:p-4 space-y-2">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Notas
                </h3>
                <p className="text-sm text-muted-foreground break-words">
                  {client.cli_notas}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex justify-between items-center pt-2 border-t">
          {fromTicket && ticketId && onBackToTicket ? (
            <Button variant="outline" size="sm" onClick={onBackToTicket}>
              {t.common.backToTicket || 'Volver al ticket'}
            </Button>
          ) : (
            <div />
          )}
          <Button onClick={onClose} variant="outline" size="sm">
            <X className="h-4 w-4 mr-1" />
            {t.common.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
