import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, UserPlus, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import NewUserDialog, { NewUserFormValues } from './NewUserDialog';
import UserCard from './UserCard';
import UserDetailsModal from './UserDetailsModal';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { PaginationControls } from '@/components/common/PaginationControls';
import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useI18n } from '@/contexts/I18nContext';

const ITEMS_PER_PAGE = 12;

const UserManagementPaginated: React.FC = () => {
  const { toast } = useToast();
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [openNewUserDialog, setOpenNewUserDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  // Estado de paginación local
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch users from profiles table with pagination
  const { data: usersData, isLoading: usersLoading, refetch: refetchUsers } = useQuery({
    queryKey: ['profiles', currentPage],
    queryFn: async () => {
      console.log('Fetching users from profiles...');
      
      const start = (currentPage - 1) * ITEMS_PER_PAGE;
      const end = start + ITEMS_PER_PAGE - 1;
      
      const { data, error, count } = await supabase
        .from('profiles')
        .select('id, username, email, nombre, apellido, rol, activo, fecha_creacion, usuario_id, auth_user_id', { count: 'exact' })
        .order('fecha_creacion', { ascending: false })
        .range(start, end);
      
      if (error) {
        console.error('Error fetching profiles:', error);
        throw error;
      }
      
      // Filter out any incomplete profiles and ensure all required fields exist
      const validUsers = (data || []).filter(user => 
        user.id && 
        user.username && 
        user.email && 
        user.nombre && 
        user.apellido
      ).map(user => ({
        ...user,
        rol: user.rol || 'sin_rol',
        activo: user.activo ?? true,
        fecha_creacion: user.fecha_creacion || new Date().toISOString()
      }));
      
      console.log('Users fetched:', validUsers);
      
      // Actualizar total de páginas
      if (count !== null) {
        const pages = Math.ceil(count / ITEMS_PER_PAGE);
        setTotalPages(pages);
      }
      
      return { users: validUsers, total: count || 0 };
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });

  const users = usersData?.users || [];
  const totalUsers = usersData?.total || 0;

  // Create user mutation using Edge Function
  const createUsuarioMutation = useMutation({
    mutationFn: async (userData: NewUserFormValues) => {
      console.log('Creating new user via Edge Function:', userData);
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error('No active session');
      }
      
      // Llamar a la Edge Function con el token de autorización
      const response = await fetch(
        `https://oepzpbbgtfipsespipib.supabase.co/functions/v1/create-user-admin`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: userData.email,
            password: userData.password,
            username: userData.username,
            nombre: userData.nombre,
            apellido: userData.apellido,
          }),
        }
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error creating user via Edge Function:', errorData);
        throw new Error(errorData.error || 'Failed to create user');
      }
      
      const result = await response.json();
      console.log('User created successfully via Edge Function:', result);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      toast({
        title: t.common.success,
        description: t.settings.users.userCreatedSuccessfully,
      });
      setOpenNewUserDialog(false);
    },
    onError: (error: any) => {
      console.error('User creation error:', error);
      toast({
        title: t.common.error,
        description: error.message || t.settings.users.couldNotCreateUser,
        variant: 'destructive',
      });
    },
  });

  // Update user role mutation
  const updateUsuarioRolMutation = useMutation({
    mutationFn: async ({ usuarioId, rol }: { usuarioId: string, rol: string }) => {
      console.log('Updating user role:', { usuarioId, rol });
      
      const { data, error } = await supabase
        .from('profiles')
        .update({ rol })
        .eq('id', usuarioId)
        .select();
      
      if (error) {
        console.error('Error updating role:', error);
        throw error;
      }
      
      console.log('Role updated successfully:', data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      toast({
        title: t.common.success,
        description: t.settings.users.roleUpdatedSuccessfully,
      });
    },
    onError: (error: any) => {
      console.error('Role update error:', error);
      toast({
        title: t.common.error,
        description: error.message || t.settings.users.couldNotUpdateRole,
        variant: 'destructive',
      });
    }
  });

  // Delete user mutation using edge function
  const deleteUsuarioMutation = useMutation({
    mutationFn: async (usuarioId: string) => {
      console.log('Deleting user via Edge Function:', usuarioId);
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error('No active session');
      }
      
      // Llamar a la Edge Function para eliminar el usuario
      const response = await fetch(
        `https://oepzpbbgtfipsespipib.supabase.co/functions/v1/delete-user-admin`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: usuarioId,
          }),
        }
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error deleting user via Edge Function:', errorData);
        throw new Error(errorData.error || 'Failed to delete user');
      }
      
      const result = await response.json();
      console.log('User deleted successfully via Edge Function:', result);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      toast({
        title: t.common.success,
        description: t.settings.users.userDeletedSuccessfully,
      });
    },
    onError: (error: any) => {
      console.error('User deletion error:', error);
      toast({
        title: t.common.error,
        description: error.message || t.settings.users.couldNotDeleteUser,
        variant: 'destructive',
      });
    }
  });

  const handleNewUserSubmit = (data: NewUserFormValues) => {
    createUsuarioMutation.mutate(data);
  };

  const handleDeleteUser = (id: string) => {
    const user = users.find(u => u.id === id);
    if (user) {
      setUserToDelete(user);
      setShowDeleteDialog(true);
    }
  };

  const confirmDelete = () => {
    if (userToDelete) {
      deleteUsuarioMutation.mutate(userToDelete.id);
      setShowDeleteDialog(false);
      setUserToDelete(null);
    }
  };

  const handleUpdateRole = (usuarioId: string, rol: string) => {
    updateUsuarioRolMutation.mutate({ usuarioId, rol });
  };

  const handleViewUser = (user: any) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  const handleResetPassword = async (userId: string, email: string) => {
    try {
      console.log('🔄 Sending password reset email to:', email);
      
      const redirectUrl = `${window.location.origin}/auth`;
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (error) {
        console.error('❌ Error sending reset email:', error);
        throw error;
      }

      toast({
        title: t.common.success,
        description: 'Email de recuperación enviado exitosamente. El usuario recibirá un enlace para restablecer su contraseña.',
        duration: 5000,
      });
    } catch (error: any) {
      console.error('❌ Error completo:', error);
      toast({
        title: t.common.error,
        description: error.message || 'Error al enviar el email de recuperación. Inténtalo de nuevo.',
        variant: 'destructive',
      });
    }
  };

  const handleRefresh = () => {
    refetchUsers();
    toast({
      title: t.common.success,
      description: t.messages.success.dataRefreshed,
    });
  };

  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 hover:shadow-lg transition-all duration-300">
      <CardHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
              <Users className="w-5 h-5 text-primary flex-shrink-0" />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="text-xl md:text-2xl truncate">{t.settings.users.userManagement}</CardTitle>
              <CardDescription className="mt-1">
                {t.settings.users.userManagementDescription}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button 
              size="sm"
              variant="outline"
              className="h-9"
              onClick={handleRefresh}
              disabled={usersLoading}
            >
              <RefreshCw className={`h-4 w-4 ${usersLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline ml-2">{t.common.refresh}</span>
            </Button>
            <Button 
              size="sm"
              className="h-9 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70" 
              onClick={() => setOpenNewUserDialog(true)}
            >
              <UserPlus className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">{t.settings.users.newUser}</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-hidden pt-6">
        {usersLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">{t.settings.users.loadingUsers}</p>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">{t.settings.users.noUsersRegistered}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onView={handleViewUser}
                  onDelete={handleDeleteUser}
                  onUpdateRole={handleUpdateRole}
                  onResetPassword={handleResetPassword}
                  isDeletePending={deleteUsuarioMutation.isPending}
                  isUpdateRolePending={updateUsuarioRolMutation.isPending}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-6">
                <PaginationControls
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  hasNextPage={currentPage < totalPages}
                  hasPreviousPage={currentPage > 1}
                  startIndex={(currentPage - 1) * ITEMS_PER_PAGE + 1}
                  endIndex={Math.min(currentPage * ITEMS_PER_PAGE, totalUsers)}
                  totalItems={totalUsers}
                />
              </div>
            )}
          </>
        )}
      </CardContent>

      <NewUserDialog 
        open={openNewUserDialog} 
        onOpenChange={setOpenNewUserDialog} 
        onSubmit={handleNewUserSubmit}
        isPending={createUsuarioMutation.isPending}
      />

      <UserDetailsModal
        user={selectedUser}
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedUser(null);
        }}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
        title={t.settings.users.confirmDeleteUser}
        description={t.settings.users.confirmDeleteUserDescription || "Esta acción eliminará permanentemente al usuario y todos sus datos asociados. Esta acción NO se puede deshacer."}
        itemName={userToDelete ? `${userToDelete.nombre} ${userToDelete.apellido}` : undefined}
        isLoading={deleteUsuarioMutation.isPending}
      />
    </Card>
  );
};

export default UserManagementPaginated;
