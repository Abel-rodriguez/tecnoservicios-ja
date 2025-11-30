import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  User, 
  MapPin, 
  Phone, 
  Wrench, 
  Eye,
  Edit,
  Trash2,
  MoreVertical
} from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useHapticFeedback } from '@/hooks/useMobileGestures';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface MobileTicketCardProps {
  ticket: {
    ticket_id: number;
    ticket_numero?: string;
    titulo: string;
    descripcion?: string;
    estado: string;
    prioridad: string;
    fecha_creacion: string;
    cliente?: {
      nombre: string;
      telefono?: string;
      direccion?: string;
    };
    tecnico?: {
      nombre: string;
      apellido: string;
    };
  };
  onView?: (ticketId: number) => void;
  onEdit?: (ticketId: number) => void;
  onDelete?: (ticketId: number) => void;
  onCreateRepair?: (ticketId: number) => void;
  className?: string;
}

export const MobileTicketCard: React.FC<MobileTicketCardProps> = ({
  ticket,
  onView,
  onEdit,
  onDelete,
  onCreateRepair,
  className,
}) => {
  const { lightImpact } = useHapticFeedback();

  const getStatusColor = (estado: string) => {
    switch (estado.toLowerCase()) {
      case 'abierto':
      case 'nuevo':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'en_progreso':
      case 'en progreso':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'pendiente':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'cerrado':
      case 'completado':
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const getPriorityColor = (prioridad: string) => {
    switch (prioridad.toLowerCase()) {
      case 'alta':
        return 'bg-red-500/10 text-red-600 border-red-500/20';
      case 'media':
        return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
      case 'baja':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const handleAction = (action: () => void) => {
    lightImpact();
    action();
  };

  return (
    <Card className={`relative overflow-hidden transition-all duration-200 active:scale-[0.98] ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <CardTitle className="text-base font-semibold truncate">
                #{ticket.ticket_numero || ticket.ticket_id} - {ticket.titulo}
              </CardTitle>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge className={`text-xs border flex-shrink-0 ${getStatusColor(ticket.estado)}`}>
                {ticket.estado.replace('_', ' ').toUpperCase()}
              </Badge>
              <Badge className={`text-xs border flex-shrink-0 ${getPriorityColor(ticket.prioridad)}`}>
                {ticket.prioridad.toUpperCase()}
              </Badge>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 ml-2"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onView && (
                <DropdownMenuItem onClick={() => handleAction(() => onView(ticket.ticket_id))}>
                  <Eye className="mr-2 h-4 w-4" />
                  Ver detalles
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem onClick={() => handleAction(() => onEdit(ticket.ticket_id))}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
              )}
              {onCreateRepair && (
                <DropdownMenuItem onClick={() => handleAction(() => onCreateRepair(ticket.ticket_id))}>
                  <Wrench className="mr-2 h-4 w-4" />
                  Crear reparación
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem 
                  onClick={() => handleAction(() => onDelete(ticket.ticket_id))}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3 overflow-hidden">
        {ticket.descripcion && (
          <p className="text-sm text-muted-foreground line-clamp-2 break-words">
            {ticket.descripcion}
          </p>
        )}

        <div className="space-y-2 overflow-hidden">
          <div className="flex items-center text-sm overflow-hidden min-w-0">
            <Calendar className="w-4 h-4 mr-2 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground truncate min-w-0">
              {format(new Date(ticket.fecha_creacion), 'dd/MM/yyyy HH:mm', { locale: es })}
            </span>
          </div>

          {ticket.cliente && (
            <div className="flex items-center text-sm overflow-hidden min-w-0">
              <User className="w-4 h-4 mr-2 text-muted-foreground flex-shrink-0" />
              <div className="flex-1 min-w-0 overflow-hidden">
                <span className="font-medium truncate block min-w-0">{ticket.cliente.nombre}</span>
                {ticket.cliente.telefono && (
                  <div className="flex items-center mt-1 overflow-hidden min-w-0">
                    <Phone className="w-3 h-3 mr-1 text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground text-xs truncate min-w-0">{ticket.cliente.telefono}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {ticket.cliente?.direccion && (
            <div className="flex items-start gap-2 overflow-hidden min-w-0">
              <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground text-xs line-clamp-2 break-words flex-1 min-w-0">
                {ticket.cliente.direccion}
              </span>
            </div>
          )}

          {ticket.tecnico && (
            <div className="flex items-center text-sm">
              <Wrench className="w-4 h-4 mr-2 text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground">
                Asignado a: {ticket.tecnico.nombre} {ticket.tecnico.apellido}
              </span>
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="flex space-x-2 pt-2">
          {onView && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={() => handleAction(() => onView(ticket.ticket_id))}
            >
              <Eye className="w-4 h-4 mr-1" />
              Ver
            </Button>
          )}
          {onCreateRepair && ticket.estado.toLowerCase() !== 'cerrado' && (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => handleAction(() => onCreateRepair(ticket.ticket_id))}
            >
              <Wrench className="w-4 h-4 mr-1" />
              Reparar
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};