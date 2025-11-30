
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import { toast } from 'sonner';
import { useEffect } from 'react';

export interface Notification {
  notificacion_id: number;
  titulo: string;
  mensaje: string;
  tipo: 'info' | 'warning' | 'error' | 'success';
  leida: boolean;
  fecha_creacion: string;
  fecha_leida: string | null;
}

export const useNotifications = () => {
  const { userProfile } = useAuth();
  const queryClient = useQueryClient();

  // Obtener notificaciones del usuario
  const { data: notifications = [], isLoading } = useQuery({
    queryKey: ['notifications', userProfile?.usuario_id],
    queryFn: async () => {
      if (!userProfile?.usuario_id) return [];
      
      const { data, error } = await supabase
        .from('notificaciones')
        .select('*')
        .eq('usuario_id', userProfile.usuario_id)
        .order('fecha_creacion', { ascending: false })
        .limit(10);

      if (error) {
        console.error('Error fetching notifications:', error);
        return [];
      }

      return data as Notification[];
    },
    enabled: !!userProfile?.usuario_id,
  });

  // Suscripción en tiempo real a nuevas notificaciones
  useEffect(() => {
    if (!userProfile?.usuario_id) return;

    const channel = supabase
      .channel('notificaciones-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notificaciones',
          filter: `usuario_id=eq.${userProfile.usuario_id}`
        },
        (payload) => {
          const newNotification = payload.new as Notification;
          
          // Mostrar toast según el tipo de notificación
          const toastFn = newNotification.tipo === 'error' ? toast.error :
                         newNotification.tipo === 'warning' ? toast.warning :
                         newNotification.tipo === 'success' ? toast.success :
                         toast.info;
          
          toastFn(newNotification.titulo, {
            description: newNotification.mensaje,
          });

          // Invalidar query para refrescar la lista
          queryClient.invalidateQueries({ queryKey: ['notifications'] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userProfile?.usuario_id, queryClient]);

  // Marcar notificación como leída
  const markAsReadMutation = useMutation({
    mutationFn: async (notificationId: number) => {
      const { error } = await supabase
        .from('notificaciones')
        .update({ 
          leida: true, 
          fecha_leida: new Date().toISOString() 
        })
        .eq('notificacion_id', notificationId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
    onError: (error) => {
      console.error('Error marking notification as read:', error);
      toast.error('Error al marcar notificación como leída');
    },
  });

  // Crear notificación (para admins)
  const createNotificationMutation = useMutation({
    mutationFn: async (notification: {
      usuario_id: number;
      titulo: string;
      mensaje: string;
      tipo?: 'info' | 'warning' | 'error' | 'success';
    }) => {
      const { error } = await supabase
        .from('notificaciones')
        .insert(notification);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('Notificación creada exitosamente');
    },
    onError: (error) => {
      console.error('Error creating notification:', error);
      toast.error('Error al crear notificación');
    },
  });

  const unreadCount = notifications.filter(n => !n.leida).length;

  return {
    notifications,
    unreadCount,
    isLoading,
    markAsRead: markAsReadMutation.mutate,
    createNotification: createNotificationMutation.mutate,
    isMarkingAsRead: markAsReadMutation.isPending,
    isCreatingNotification: createNotificationMutation.isPending,
  };
};
