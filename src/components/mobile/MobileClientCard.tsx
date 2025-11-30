import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Ticket,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Plus
} from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useHapticFeedback } from '@/hooks/useMobileGestures';

interface MobileClientCardProps {
  client: {
    cliente_id: number;
    nombre: string;
    email?: string;
    telefono?: string;
    direccion?: string;
    estado?: string;
    _count?: {
      tickets: number;
    };
  };
  onView?: (clientId: number) => void;
  onEdit?: (clientId: number) => void;
  onDelete?: (clientId: number) => void;
  onCreateTicket?: (clientId: number) => void;
  onCall?: (phone: string) => void;
  onEmail?: (email: string) => void;
  className?: string;
}

export const MobileClientCard: React.FC<MobileClientCardProps> = ({
  client,
  onView,
  onEdit,
  onDelete,
  onCreateTicket,
  onCall,
  onEmail,
  className,
}) => {
  const { lightImpact } = useHapticFeedback();

  const getStatusColor = (estado?: string) => {
    switch (estado?.toLowerCase()) {
      case 'activo':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'inactivo':
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
      case 'suspendido':
        return 'bg-red-500/10 text-red-600 border-red-500/20';
      default:
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
    }
  };

  const handleAction = (action: () => void) => {
    lightImpact();
    action();
  };

  const handlePhoneCall = (phone: string) => {
    lightImpact();
    if (onCall) {
      onCall(phone);
    } else {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleEmail = (email: string) => {
    lightImpact();
    if (onEmail) {
      onEmail(email);
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <Card className={`relative overflow-hidden transition-all duration-200 active:scale-[0.98] ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0 overflow-hidden">
            <CardTitle className="text-base font-semibold truncate mb-2">
              {client.nombre}
            </CardTitle>
            
            <div className="flex flex-wrap gap-2">
              {client.estado && (
                <Badge className={`text-xs border flex-shrink-0 ${getStatusColor(client.estado)}`}>
                  {client.estado.toUpperCase()}
                </Badge>
              )}
              {client._count && client._count.tickets > 0 && (
                <Badge variant="secondary" className="text-xs flex-shrink-0">
                  {client._count.tickets} tickets
                </Badge>
              )}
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
                <DropdownMenuItem onClick={() => handleAction(() => onView(client.cliente_id))}>
                  <Eye className="mr-2 h-4 w-4" />
                  Ver detalles
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem onClick={() => handleAction(() => onEdit(client.cliente_id))}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
              )}
              {onCreateTicket && (
                <DropdownMenuItem onClick={() => handleAction(() => onCreateTicket(client.cliente_id))}>
                  <Plus className="mr-2 h-4 w-4" />
                  Crear ticket
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem 
                  onClick={() => handleAction(() => onDelete(client.cliente_id))}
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
        <div className="space-y-2 overflow-hidden">
          {client.email && (
            <div className="flex items-center text-sm group overflow-hidden min-w-0">
              <Mail className="w-4 h-4 mr-2 text-muted-foreground flex-shrink-0" />
              <button
                className="text-muted-foreground hover:text-primary underline-offset-4 hover:underline truncate flex-1 text-left min-w-0 overflow-hidden"
                onClick={() => handleEmail(client.email!)}
              >
                {client.email}
              </button>
            </div>
          )}

          {client.telefono && (
            <div className="flex items-center text-sm group overflow-hidden min-w-0">
              <Phone className="w-4 h-4 mr-2 text-muted-foreground flex-shrink-0" />
              <button
                className="text-muted-foreground hover:text-primary underline-offset-4 hover:underline truncate flex-1 text-left min-w-0 overflow-hidden"
                onClick={() => handlePhoneCall(client.telefono!)}
              >
                {client.telefono}
              </button>
            </div>
          )}

          {client.direccion && (
            <div className="flex items-start gap-2 overflow-hidden min-w-0">
              <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground text-xs line-clamp-2 break-words flex-1 min-w-0">
                {client.direccion}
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
              onClick={() => handleAction(() => onView(client.cliente_id))}
            >
              <Eye className="w-4 h-4 mr-1" />
              Ver
            </Button>
          )}
          {onCreateTicket && (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => handleAction(() => onCreateTicket(client.cliente_id))}
            >
              <Ticket className="w-4 h-4 mr-1" />
              Ticket
            </Button>
          )}
          {client.telefono && (
            <Button
              size="sm"
              variant="outline"
              className="px-3"
              onClick={() => handlePhoneCall(client.telefono!)}
            >
              <Phone className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};