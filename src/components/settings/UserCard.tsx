import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Eye, Trash2, Key, Mail } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface User {
  id: string;
  username: string;
  email: string;
  nombre: string;
  apellido: string;
  rol: string;
  activo: boolean;
  fecha_creacion: string;
}

interface UserCardProps {
  user: User;
  onView: (user: User) => void;
  onDelete: (userId: string) => void;
  onUpdateRole: (userId: string, rol: string) => void;
  onResetPassword?: (userId: string, email: string) => void;
  isDeletePending?: boolean;
  isUpdateRolePending?: boolean;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onView,
  onDelete,
  onUpdateRole,
  onResetPassword,
  isDeletePending = false,
  isUpdateRolePending = false
}) => {
  const { t } = useI18n();

  const getRoleBadgeVariant = (rol: string) => {
    if (!rol) return 'outline';
    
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

  const getRoleDisplayName = (rol: string) => {
    if (!rol) {
      return t.settings.users.roleNone || 'Sin rol';
    }
    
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

  const handleRoleChange = (newRole: string) => {
    onUpdateRole(user.id, newRole);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between overflow-hidden">
          <div className="space-y-1 flex-1 min-w-0 overflow-hidden">
            <h3 className="font-semibold text-lg truncate min-w-0">{user.nombre} {user.apellido}</h3>
            <p className="text-sm text-muted-foreground truncate min-w-0">@{user.username}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">{t.common.actions}</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onView(user)}>
                <Eye className="mr-2 h-4 w-4" />
                {t.settings.users.viewDetails}
              </DropdownMenuItem>
              {onResetPassword && (
                <DropdownMenuItem onClick={() => onResetPassword(user.id, user.email)}>
                  <Key className="mr-2 h-4 w-4" />
                  Enviar email de recuperación
                </DropdownMenuItem>
              )}
              <DropdownMenuItem
                onClick={() => onDelete(user.id)}
                className="text-destructive hover:bg-destructive/10"
                disabled={isDeletePending}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {t.common.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 overflow-hidden">
        <div className="flex items-center gap-2 text-sm overflow-hidden min-w-0">
          <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <span className="text-muted-foreground truncate min-w-0">{user.email}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{t.settings.users.role}:</span>
          <Badge variant={getRoleBadgeVariant(user.rol)}>
            {getRoleDisplayName(user.rol)}
          </Badge>
        </div>

        <div className="pt-2 overflow-hidden">
          <Select
            value={user.rol}
            onValueChange={handleRoleChange}
            disabled={isUpdateRolePending}
          >
            <SelectTrigger className="w-full max-w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sin_rol">{t.settings.users.roleNone}</SelectItem>
              <SelectItem value="recepcion">{t.settings.users.roleReception}</SelectItem>
              <SelectItem value="tecnico">{t.settings.users.roleTechnician}</SelectItem>
              <SelectItem value="admin">{t.settings.users.roleAdmin}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between pt-2 border-t overflow-hidden gap-2">
          <span className="text-xs text-muted-foreground truncate min-w-0 flex-1">
            {t.settings.users.registeredOn}: {new Date(user.fecha_creacion).toLocaleDateString()}
          </span>
          <Badge variant={user.activo ? 'default' : 'secondary'} className="text-xs flex-shrink-0">
            {user.activo ? t.common.active : t.common.inactive}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserCard;
