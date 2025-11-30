import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useOfflineStatus } from './useOfflineStatus';
import { 
  readOffline, 
  createOffline, 
  updateOffline, 
  deleteOffline 
} from '@/utils/offlineOperations';

export const useOfflineCRUD = (table: string) => {
  const { isOnline } = useOfflineStatus();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);

  // CREATE con soporte offline
  const create = useCallback(async (data: any) => {
    setIsProcessing(true);
    
    try {
      if (!isOnline) {
        // Guardar offline
        const result = await createOffline(table, data);
        toast.info('💾 Guardado localmente', {
          description: 'Se sincronizará cuando vuelva la conexión',
          duration: 3000,
        });
        
        // Invalidar queries para refrescar la UI
        queryClient.invalidateQueries({ queryKey: [table] });
        
        return { ...data, id: result.id };
      }
      
      // Si está online, hacer la petición normal
      console.log('Creating online:', table, data);
      toast.success('✅ Registro creado');
      
      // Invalidar queries
      queryClient.invalidateQueries({ queryKey: [table] });
      
      return data;
    } catch (error) {
      console.error('Create error:', error);
      toast.error('❌ Error al crear registro');
      throw error;
    } finally {
      setIsProcessing(false);
    }
  }, [table, isOnline, queryClient]);

  // READ con fallback a cache offline
  const read = useCallback(async (id: string | number) => {
    try {
      if (isOnline) {
        // Si está online, hacer la petición normal
        console.log('Reading online:', table, id);
        return null; // Aquí iría tu lógica de API
      } else {
        // Si está offline, leer de cache
        const cachedData = await readOffline(table, id);
        
        if (cachedData) {
          toast.info('Datos cargados desde cache local');
          return cachedData;
        } else {
          toast.warning('No hay datos disponibles offline');
          return null;
        }
      }
    } catch (error) {
      console.error('Read error:', error);
      toast.error('Error al leer registro');
      throw error;
    }
  }, [table, isOnline]);

  // UPDATE con soporte offline  
  const update = useCallback(async (id: string | number, data: any) => {
    setIsProcessing(true);
    
    try {
      if (!isOnline) {
        // Guardar offline
        await updateOffline(table, id, data);
        toast.info('💾 Actualización guardada localmente', {
          description: 'Se sincronizará cuando vuelva la conexión',
          duration: 3000,
        });
        
        // Invalidar queries para refrescar la UI
        queryClient.invalidateQueries({ queryKey: [table] });
        
        return data;
      }
      
      // Si está online, hacer la petición normal
      console.log('Updating online:', table, id, data);
      toast.success('✅ Registro actualizado');
      
      // Invalidar queries
      queryClient.invalidateQueries({ queryKey: [table] });
      
      return data;
    } catch (error) {
      console.error('Update error:', error);
      toast.error('❌ Error al actualizar registro');
      throw error;
    } finally {
      setIsProcessing(false);
    }
  }, [table, isOnline, queryClient]);

  // DELETE con soporte offline
  const remove = useCallback(async (id: string | number) => {
    setIsProcessing(true);
    
    try {
      if (!isOnline) {
        // Guardar offline
        await deleteOffline(table, id);
        toast.info('💾 Eliminación guardada localmente', {
          description: 'Se sincronizará cuando vuelva la conexión',
          duration: 3000,
        });
        
        // Invalidar queries para refrescar la UI
        queryClient.invalidateQueries({ queryKey: [table] });
        
        return true;
      }
      
      // Si está online, hacer la petición normal
      console.log('Deleting online:', table, id);
      toast.success('✅ Registro eliminado');
      
      // Invalidar queries
      queryClient.invalidateQueries({ queryKey: [table] });
      
      return true;
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('❌ Error al eliminar registro');
      throw error;
    } finally {
      setIsProcessing(false);
    }
  }, [table, isOnline, queryClient]);

  return {
    create,
    read,
    update,
    remove,
    isProcessing,
    isOnline,
  };
};
