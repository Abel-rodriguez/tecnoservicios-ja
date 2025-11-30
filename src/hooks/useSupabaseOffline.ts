import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useOfflineStatus } from './useOfflineStatus';
import { createOffline, updateOffline, deleteOffline } from '@/utils/offlineOperations';
import { supabase } from '@/integrations/supabase/client';
import { useI18n } from '@/contexts/I18nContext';

interface UseSupabaseOfflineOptions {
  table: string;
  queryKey: string[];
  onSuccess?: () => void;
}

/**
 * Hook para operaciones CRUD con Supabase que soporta modo offline
 * Las operaciones se guardan localmente cuando no hay conexión y se sincronizan automáticamente
 */
export const useSupabaseOffline = ({ table, queryKey, onSuccess }: UseSupabaseOfflineOptions) => {
  const { isOnline } = useOfflineStatus();
  const queryClient = useQueryClient();
  const { t } = useI18n();

  // CREATE
  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!isOnline) {
        // Guardar offline
        const result = await createOffline(table, data);
        return { data: { ...data, id: result.id }, fromCache: true };
      }

      // Guardar online
      const { data: result, error } = await (supabase as any)
        .from(table)
        .insert(data)
        .select()
        .single();

      if (error) throw error;
      return { data: result, fromCache: false };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey });
      
      if (result.fromCache) {
        toast.info(t.offline.savedLocally, {
          description: t.offline.savedLocallyDescription,
          duration: 3000,
        });
      } else {
        toast.success(t.offline.recordCreated);
      }
      
      onSuccess?.();
    },
    onError: (error: any) => {
      console.error('Create error:', error);
      toast.error(t.offline.createError);
    },
  });

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string | number; data: any }) => {
      if (!isOnline) {
        // Actualizar offline
        await updateOffline(table, id, data);
        return { data, fromCache: true };
      }

      // Actualizar online
      const { data: result, error } = await (supabase as any)
        .from(table)
        .update(data)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { data: result, fromCache: false };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey });
      
      if (result.fromCache) {
        toast.info(t.offline.updateSavedLocally, {
          description: t.offline.updateSavedLocallyDescription,
          duration: 3000,
        });
      } else {
        toast.success(t.offline.recordUpdated);
      }
      
      onSuccess?.();
    },
    onError: (error: any) => {
      console.error('Update error:', error);
      toast.error(t.offline.updateError);
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (id: string | number) => {
      if (!isOnline) {
        // Eliminar offline
        await deleteOffline(table, id);
        return { fromCache: true };
      }

      // Eliminar online
      const { error } = await (supabase as any)
        .from(table)
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { fromCache: false };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey });
      
      if (result.fromCache) {
        toast.info(t.offline.deleteSavedLocally, {
          description: t.offline.deleteSavedLocallyDescription,
          duration: 3000,
        });
      } else {
        toast.success(t.offline.recordDeleted);
      }
      
      onSuccess?.();
    },
    onError: (error: any) => {
      console.error('Delete error:', error);
      toast.error(t.offline.deleteError);
    },
  });

  return {
    create: createMutation.mutate,
    update: updateMutation.mutate,
    remove: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isProcessing: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
    isOnline,
  };
};

