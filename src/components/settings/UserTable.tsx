
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Edit, Trash2, UserCheck, UserX } from 'lucide-react';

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

interface UserTableProps {
  users: User[];
  onEdit?: (user: User) => void;
  onDelete: (userId: string) => void;
  onToggleStatus?: (userId: string, currentStatus: boolean) => void;
  onUpdateRole?: (userId: string, rol: string) => void;
  isLoading: boolean;
  isDeletePending?: boolean;
  isUpdateRolePending?: boolean;
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  onEdit,
  onDelete,
  onToggleStatus,
  onUpdateRole,
  isLoading,
  isDeletePending = false,
  isUpdateRolePending = false
}) => {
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

  const getRoleDisplayName = (rol: string) => {
    switch (rol) {
      case 'admin':
        return 'Administrador';
      case 'tecnico':
        return 'Técnico';
      case 'recepcion':
        return 'Recepción';
      case 'sin_rol':
        return 'Sin Rol';
      default:
        return rol.charAt(0).toUpperCase() + rol.slice(1);
    }
  };

  const handleRoleChange = (userId: string, newRole: string) => {
    if (onUpdateRole) {
      onUpdateRole(userId, newRole);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-md border border-border bg-card">
        <div className="p-8 text-center">
          <div className="animate-pulse">
            <div className="h-4 bg-muted rounded w-1/4 mx-auto"></div>
          </div>
          <p className="text-muted-foreground mt-2">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-md border border-border bg-card">
        <div className="p-8 text-center">
          <p className="text-muted-foreground">No hay usuarios registrados</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-muted/50">
              <TableHead className="text-foreground min-w-[120px]">Usuario</TableHead>
              <TableHead className="text-foreground min-w-[200px]">Email</TableHead>
              <TableHead className="text-foreground min-w-[150px]">Nombre Completo</TableHead>
              <TableHead className="text-foreground min-w-[180px]">Rol</TableHead>
              <TableHead className="text-foreground min-w-[100px]">Estado</TableHead>
              <TableHead className="text-foreground min-w-[120px]">Fecha Registro</TableHead>
              <TableHead className="text-foreground text-right min-w-[100px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="border-border hover:bg-muted/50">
                <TableCell className="font-medium text-foreground">
                  <div className="max-w-[120px] truncate">{user.username}</div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <div className="max-w-[200px] truncate">{user.email}</div>
                </TableCell>
                <TableCell className="text-foreground">
                  <div className="max-w-[150px] truncate">{user.nombre} {user.apellido}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 min-w-0">
                    <Badge variant={getRoleBadgeVariant(user.rol)} className="flex-shrink-0">
                      {getRoleDisplayName(user.rol)}
                    </Badge>
                    {onUpdateRole && (
                      <Select
                        value={user.rol}
                        onValueChange={(value) => handleRoleChange(user.id, value)}
                        disabled={isUpdateRolePending}
                      >
                        <SelectTrigger className="w-32 max-w-full h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sin_rol">Sin Rol</SelectItem>
                          <SelectItem value="recepcion">Recepción</SelectItem>
                          <SelectItem value="tecnico">Técnico</SelectItem>
                          <SelectItem value="admin">Administrador</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={user.activo ? 'default' : 'secondary'}>
                    {user.activo ? 'Activo' : 'Inactivo'}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(user.fecha_creacion).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Abrir menú</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border">
                      {onEdit && (
                        <DropdownMenuItem 
                          onClick={() => onEdit(user)}
                          className="text-foreground hover:bg-muted"
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                      )}
                      {onToggleStatus && (
                        <DropdownMenuItem 
                          onClick={() => onToggleStatus(user.id, user.activo)}
                          className="text-foreground hover:bg-muted"
                        >
                          {user.activo ? (
                            <>
                              <UserX className="mr-2 h-4 w-4" />
                              Desactivar
                            </>
                          ) : (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Activar
                            </>
                          )}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem 
                        onClick={() => onDelete(user.id)}
                        className="text-destructive hover:bg-destructive/10"
                        disabled={isDeletePending}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UserTable;
