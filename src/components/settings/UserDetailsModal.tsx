import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Calendar, Shield, CheckCircle, XCircle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface UserDetailsModalProps {
  user: {
    id: string;
    username: string;
    email: string;
    nombre: string;
    apellido: string;
    rol: string;
    activo: boolean;
    fecha_creacion: string;
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ user, isOpen, onClose }) => {
  const { t } = useI18n();

  if (!user) return null;

  const getRoleDisplayName = (rol: string) => {
    switch (rol) {
      case 'admin':
        return t.settings.users.roleAdmin;
      case 'tecnico':
        return t.settings.users.roleTechnician;
      case 'recepcion':
        return t.settings.users.roleReception;
      case 'sin_rol':
        return t.settings.users.roleNone;
      default:
        return rol.charAt(0).toUpperCase() + rol.slice(1);
    }
  };

  const getRoleBadgeVariant = (rol: string) => {
    switch (rol) {
      case 'admin':
        return 'destructive';
      case 'tecnico':
        return 'default';
      case 'recepcion':
        return 'secondary';
      case 'sin_rol':
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl w-full mx-4">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 overflow-hidden">
            <User className="h-5 w-5 flex-shrink-0" />
            <span className="truncate">{t.settings.users.userDetails}</span>
          </DialogTitle>
          <DialogDescription>
            {t.settings.users.viewingUserDetails}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Information */}
          <div>
            <h3 className="text-sm font-medium mb-3">{t.settings.users.basicInformation}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1 overflow-hidden min-w-0">
                <p className="text-sm text-muted-foreground">{t.common.name}</p>
                <p className="text-base font-medium truncate">{user.nombre} {user.apellido}</p>
              </div>
              <div className="space-y-1 overflow-hidden min-w-0">
                <p className="text-sm text-muted-foreground">{t.settings.users.username}</p>
                <p className="text-base font-medium truncate">@{user.username}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-medium mb-3">{t.settings.users.contactInformation}</h3>
            <div className="space-y-1 overflow-hidden min-w-0">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{t.common.email}:</span>
              </div>
              <p className="text-base font-medium truncate break-all">{user.email}</p>
            </div>
          </div>

          <Separator />

          {/* Role and Status */}
          <div>
            <h3 className="text-sm font-medium mb-3">{t.settings.users.roleAndStatus}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{t.settings.users.role}:</span>
                </div>
                <Badge variant={getRoleBadgeVariant(user.rol)} className="mt-1">
                  {getRoleDisplayName(user.rol)}
                </Badge>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {user.activo ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span className="text-sm text-muted-foreground">{t.common.status}:</span>
                </div>
                <Badge variant={user.activo ? 'default' : 'secondary'} className="mt-1">
                  {user.activo ? t.common.active : t.common.inactive}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Registration Information */}
          <div>
            <h3 className="text-sm font-medium mb-3">{t.settings.users.registrationInfo}</h3>
            <div className="space-y-1 overflow-hidden min-w-0">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{t.settings.users.registeredOn}:</span>
              </div>
              <p className="text-base font-medium break-words">
                {new Date(user.fecha_creacion).toLocaleDateString()} {new Date(user.fecha_creacion).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UserDetailsModal;
