
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Phone, User, Wrench, FileText, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { es, enUS, fr, ptBR } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';

interface TicketInfoProps {
  ticket: any;
}

export function TicketInfo({ ticket }: TicketInfoProps) {
  const { t, language } = useI18n();
  
  if (!ticket) return null;

  // Configurar locale para date-fns según el idioma
  const getDateLocale = () => {
    switch (language) {
      case 'en': return enUS;
      case 'fr': return fr;
      case 'pt': return ptBR;
      case 'es':
      default: return es;
    }
  };

  return (
    <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg text-blue-800 dark:text-blue-200">
          <FileText className="h-5 w-5" />
          {t.repairs.ticketInfo.title} #{ticket.tic_id}
          <Badge variant="outline" className="ml-auto text-xs border-blue-300 dark:border-blue-600 text-blue-700 dark:text-blue-300">
            {format(new Date(ticket.tic_fecha), 'PPP', { locale: getDateLocale() })}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Información del Cliente */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2 border-b border-blue-200 dark:border-blue-700 pb-1">
              <User className="h-4 w-4" />
              {t.repairs.ticketInfo.clientInfo}
            </h4>
            <div className="space-y-2 pl-6">
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">{ticket.cliente?.cli_nombre}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t.repairs.ticketInfo.idNumber}: {ticket.cliente?.cli_cedula}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="h-3 w-3" />
                <span>{ticket.cliente?.cli_telefono}</span>
                {ticket.cliente?.cli_telefono2 && (
                  <span className="text-gray-400 dark:text-gray-500">/ {ticket.cliente?.cli_telefono2}</span>
                )}
              </div>
            </div>
          </div>

          {/* Información de la Reparación Principal */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2 border-b border-blue-200 dark:border-blue-700 pb-1">
              <Wrench className="h-4 w-4" />
              {t.repairs.ticketInfo.mainRepair}
            </h4>
            <div className="space-y-2 pl-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t.repairs.ticketInfo.problemDescription}:</p>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 p-2 rounded border border-gray-200 dark:border-gray-700">
                  {ticket.reparacion?.rep_falla_ec}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Calendar className="h-3 w-3" />
                <span>{t.repairs.ticketInfo.startDate}: {format(new Date(ticket.reparacion?.rep_fecha_inicio), 'PPp', { locale: getDateLocale() })}</span>
              </div>
              {ticket.reparacion?.rep_fecha_fin && (
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="h-3 w-3" />
                  <span>{t.repairs.ticketInfo.endDate}: {format(new Date(ticket.reparacion?.rep_fecha_fin), 'PPp', { locale: getDateLocale() })}</span>
                </div>
              )}
              <div className="pt-1">
                <Badge variant={ticket.reparacion?.rep_fecha_fin ? "default" : "secondary"} className="text-xs">
                  {ticket.reparacion?.rep_fecha_fin ? t.repairs.ticketInfo.completed : t.repairs.ticketInfo.inProcess}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Electrodomésticos Asociados */}
        {ticket.electrodomesticos && ticket.electrodomesticos.length > 0 && (
          <div className="border-t border-blue-200 dark:border-blue-700 pt-4">
            <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2 mb-3">
              <Wrench className="h-4 w-4" />
              {t.repairs.ticketInfo.associatedEquipment} ({ticket.electrodomesticos.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ticket.electrodomesticos.map((electro: any, index: number) => (
                <div key={electro.elec_id || index} className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start gap-2">
                    <Wrench className="h-4 w-4 text-blue-500 dark:text-blue-400 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 dark:text-gray-100 truncate">
                        {electro.elec_nombre_obj}
                      </p>
                      {electro.modelo && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">{t.repairs.ticketInfo.model}: {electro.modelo}</p>
                      )}
                      {electro.elec_ubicacion && (
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-1">
                          <MapPin className="h-3 w-3" />
                          {electro.elec_ubicacion}
                        </div>
                      )}
                      {electro.elec_falla && (
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 bg-gray-50 dark:bg-gray-700 p-1 rounded">
                          <span className="font-medium">{t.repairs.ticketInfo.fault}:</span> {electro.elec_falla}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notas del Ticket */}
        {ticket.tic_note && (
          <div className="border-t border-blue-200 dark:border-blue-700 pt-4">
            <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-300 mb-2">{t.repairs.ticketInfo.ticketNotes}</h4>
            <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-700 dark:text-gray-300">{ticket.tic_note}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
