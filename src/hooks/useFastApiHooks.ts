
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { 
  clientesApi, 
  electrodomesticosApi, 
  reparacionesApi, 
  ticketsApi, 
  estadosApi,
  usuariosApi,
  configuracionApi,
  entregasApi
} from "@/api/apiClient";
import { toast } from "sonner";

// Hooks para Clientes
export function useClientesFastApi() {
  return useQuery({
    queryKey: ['clientes-fastapi'],
    queryFn: async () => {
      console.log('👥 Fetching clientes...');
      try {
        const result = await clientesApi.getAll();
        console.log('✅ Clientes fetched:', result?.length || 0);
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching clientes:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 2000,
    staleTime: 30000,
  });
}

export function useCreateClienteFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: clientesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes-fastapi'] });
      toast.success("Cliente creado exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error creating client:', error);
      toast.error(`Error al crear cliente: ${error.response?.data?.detail || error.message}`);
    }
  });
}

// Hooks para Electrodomésticos
export function useElectrodomesticosFastApi(clienteId?: number) {
  return useQuery({
    queryKey: ['electrodomesticos-fastapi', clienteId],
    queryFn: async () => {
      console.log('⚡ Fetching electrodomesticos...');
      try {
        const result = await electrodomesticosApi.getAll(clienteId);
        console.log('✅ Electrodomesticos fetched:', result?.length || 0);
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching electrodomesticos:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 2000,
    staleTime: 30000,
  });
}

export function useCreateElectrodomesticoFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: electrodomesticosApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos-fastapi'] });
      toast.success("Electrodoméstico creado exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error creating electrodomestico:', error);
      toast.error(`Error al crear electrodoméstico: ${error.response?.data?.detail || error.message}`);
    }
  });
}

// Hooks para Reparaciones
export function useReparacionesFastApi(clienteId?: number) {
  return useQuery({
    queryKey: ['reparaciones-fastapi', clienteId],
    queryFn: async () => {
      console.log('🔧 Fetching reparaciones...');
      try {
        const result = await reparacionesApi.getAll(clienteId);
        console.log('✅ Reparaciones fetched:', result?.length || 0);
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching reparaciones:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 2000,
    staleTime: 30000,
  });
}

export function useCreateReparacionFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: reparacionesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reparaciones-fastapi'] });
      toast.success("Reparación creada exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error creating reparacion:', error);
      toast.error(`Error al crear reparación: ${error.response?.data?.detail || error.message}`);
    }
  });
}

// Hooks para Tickets
export function useTicketsFastApi() {
  return useQuery({
    queryKey: ['tickets-fastapi'],
    queryFn: async () => {
      console.log('🎫 Fetching tickets from FastAPI...');
      try {
        const result = await ticketsApi.getAll();
        console.log('✅ Tickets fetched successfully:', result?.length || 0, 'tickets');
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching tickets:', error);
        if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
          console.error('🔌 Backend FastAPI no está disponible');
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose en http://localhost:8000');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 2000,
    staleTime: 30000,
  });
}

export function useTicketCompleteFastApi(ticketId?: number) {
  return useQuery({
    queryKey: ['ticket-complete-fastapi', ticketId],
    queryFn: async () => {
      if (!ticketId) return null;
      try {
        console.log('🔍 Fetching complete ticket data for ID:', ticketId);
        const result = await ticketsApi.getComplete(ticketId);
        console.log('✅ Complete ticket data received');
        return result;
      } catch (error: any) {
        console.error('❌ Error fetching complete ticket:', error);
        if (error.response?.status === 404) {
          console.warn('⚠️ Ticket not found:', ticketId);
          return null;
        }
        throw error;
      }
    },
    enabled: !!ticketId,
    retry: 1,
    retryDelay: 1000,
  });
}

export function useCreateTicketFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ticketsApi.create,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['tickets-fastapi'] });
      console.log('✅ Ticket created successfully:', data);
      toast.success("Ticket creado exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error creating ticket:', error);
      toast.error(`Error al crear ticket: ${error.response?.data?.detail || error.message}`);
    }
  });
}

export function useUpdateTicketFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => ticketsApi.update(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['tickets-fastapi'] });
      queryClient.invalidateQueries({ queryKey: ['ticket-complete-fastapi'] });
      queryClient.invalidateQueries({ queryKey: ['entregas-fastapi'] });
      console.log('✅ Ticket updated successfully:', data);
      toast.success("Ticket actualizado exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error updating ticket:', error);
      toast.error(`Error al actualizar ticket: ${error.response?.data?.detail || error.message}`);
    }
  });
}

export function useDeleteTicketFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ticketsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-fastapi'] });
      console.log('✅ Ticket deleted successfully');
      toast.success("Ticket eliminado exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error deleting ticket:', error);
      toast.error(`Error al eliminar ticket: ${error.response?.data?.detail || error.message}`);
    }
  });
}

// Hooks para Estados
export function useEstadosFastApi() {
  return useQuery({
    queryKey: ['estados-fastapi'],
    queryFn: async () => {
      console.log('📊 Fetching estados...');
      try {
        const result = await estadosApi.getAll();
        console.log('✅ Estados fetched:', result?.length || 0);
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching estados:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 1000,
  });
}

// Hooks para Usuarios
export function useUsuariosFastApi() {
  return useQuery({
    queryKey: ['usuarios-fastapi'],
    queryFn: async () => {
      console.log('👤 Fetching usuarios...');
      try {
        const result = await usuariosApi.getAll();
        console.log('✅ Usuarios fetched:', result?.length || 0);
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching usuarios:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 1000,
  });
}

export function useCreateUsuarioFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: usuariosApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios-fastapi'] });
      toast.success("Usuario creado exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error creating usuario:', error);
      toast.error(`Error al crear usuario: ${error.response?.data?.detail || error.message}`);
    }
  });
}

// Hooks para Configuración
export function useConfiguracionFastApi() {
  return useQuery({
    queryKey: ['configuracion-fastapi'],
    queryFn: async () => {
      console.log('⚙️ Fetching configuracion...');
      try {
        const result = await configuracionApi.get();
        console.log('✅ Configuracion fetched');
        return result;
      } catch (error: any) {
        console.error('❌ Error fetching configuracion:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 1000,
  });
}

export function useUpdateConfiguracionFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: configuracionApi.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-fastapi'] });
      toast.success("Configuración actualizada exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error updating configuracion:', error);
      toast.error(`Error al actualizar configuración: ${error.response?.data?.detail || error.message}`);
    }
  });
}

// Hooks para Entregas y Garantías
export function useEntregasFastApi() {
  return useQuery({
    queryKey: ['entregas-fastapi'],
    queryFn: async () => {
      console.log('📦 Fetching entregas...');
      try {
        const result = await entregasApi.getAll();
        console.log('✅ Entregas fetched:', result?.length || 0);
        return result || [];
      } catch (error: any) {
        console.error('❌ Error fetching entregas:', error);
        if (error.code === 'ERR_NETWORK') {
          throw new Error('Backend no disponible. Verifica que FastAPI esté ejecutándose.');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 2000,
    staleTime: 30000,
  });
}

export function useCreateEntregaFastApi() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: entregasApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-fastapi'] });
      queryClient.invalidateQueries({ queryKey: ['entregas-fastapi'] });
      toast.success("Entrega registrada exitosamente");
    },
    onError: (error: any) => {
      console.error('❌ Error registering entrega:', error);
      toast.error(`Error al registrar entrega: ${error.response?.data?.detail || error.message}`);
    }
  });
}
