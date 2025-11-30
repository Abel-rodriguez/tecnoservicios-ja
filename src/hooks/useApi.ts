import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ClientData, Cliente, Electrodomestico } from "@/types/database";
import { getCurrentUserName } from '@/utils/userUtils';

// Hook para obtener todos los clientes
export function useClientes() {
  return useQuery({
    queryKey: ['clientes'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cliente')
        .select('*')
        .order('cli_nombre');
      
      if (error) {
        console.error('Error fetching clientes:', error);
        throw error;
      }
      
      return data || [];
    },
  });
}

// Hook para crear un nuevo cliente
export function useCreateCliente() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (newClient: ClientData) => {
      const createdBy = await getCurrentUserName();
      
      const { data, error } = await supabase
        .from('cliente')
        .insert([{ ...newClient, creado_por: createdBy }])
        .select()
        .single();
      
      if (error) {
        console.error('Error creating cliente:', error);
        throw error;
      }
      
      return data as Cliente;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['clientes-optimized'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al crear el cliente');
    },
  });
}

// Hook para crear cliente con electrodoméstico
export function useCreateClienteWithElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { cliente: ClientData; electrodomestico: Omit<Electrodomestico, 'elec_id' | 'cliente_id' | 'created_at' | 'updated_at'> }) => {
      const createdBy = await getCurrentUserName();
      
      // Primero crear el cliente
      const { data: clienteData, error: clienteError } = await supabase
        .from('cliente')
        .insert([{ ...data.cliente, creado_por: createdBy }])
        .select()
        .single();
      
      if (clienteError) {
        console.error('Error creating cliente:', clienteError);
        throw clienteError;
      }

      // Luego crear el electrodoméstico asociado
      const { data: electroData, error: electroError } = await supabase
        .from('electrodomesticos')
        .insert([{
          ...data.electrodomestico,
          cliente_id: clienteData.cliente_id,
          creado_por: createdBy
        }])
        .select()
        .single();
      
      if (electroError) {
        console.error('Error creating electrodomestico:', electroError);
        throw electroError;
      }
      
      return { cliente: clienteData, electrodomestico: electroData };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['clientes-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al crear el cliente y electrodoméstico');
    },
  });
}

// Hook para actualizar un cliente existente
export function useUpdateCliente() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<ClientData>) => {
      const { data, error } = await supabase
        .from('cliente')
        .update(updates)
        .eq('cliente_id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating cliente:', error);
        throw error;
      }
      
      return data as Cliente;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['clientes-optimized'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al actualizar el cliente');
    },
  });
}

// Hook para eliminar un cliente
export function useDeleteCliente() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const { data, error } = await supabase
        .from('cliente')
        .delete()
        .eq('cliente_id', id);
      
      if (error) {
        console.error('Error deleting cliente:', error);
        throw error;
      }
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['clientes-optimized'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al eliminar el cliente');
    },
  });
}

// Hook para obtener todos los electrodomésticos de un cliente
export function useElectrodomesticos(clienteId?: number) {
  return useQuery({
    queryKey: ['electrodomesticos', clienteId],
    queryFn: async () => {
      let query = supabase
        .from('electrodomesticos')
        .select('*')
        .order('elec_nombre_obj');
      
      if (clienteId) {
        query = query.eq('cliente_id', clienteId);
      }
      
      const { data, error } = await query;
      
      if (error) {
        console.error('Error fetching electrodomesticos:', error);
        throw error;
      }
      
      // Transform the data to match our interface
      return (data || []).map(item => ({
        ...item,
        created_at: item.created_at ? new Date(item.created_at) : new Date(),
        updated_at: item.updated_at ? new Date(item.updated_at) : new Date()
      })) as Electrodomestico[];
    },
  });
}

// Hook para crear un nuevo electrodoméstico
export function useCreateElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (newElectrodomestico: Omit<Electrodomestico, 'elec_id' | 'created_at' | 'updated_at'>) => {
      const createdBy = await getCurrentUserName();
      
      const { data, error } = await supabase
        .from('electrodomesticos')
        .insert([{
          ...newElectrodomestico,
          creado_por: createdBy,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) {
        console.error('Error creating electrodomestico:', error);
        throw error;
      }
      
      // Transform back to our interface
      return {
        ...data,
        created_at: new Date(data.created_at),
        updated_at: new Date(data.updated_at)
      } as Electrodomestico;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al crear el electrodoméstico');
    },
  });
}

// Hook para actualizar un electrodoméstico existente
export function useUpdateElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<Electrodomestico>) => {
      // Create a clean update object, removing fields that shouldn't be updated
      const { elec_id, created_at, updated_at, ...cleanUpdates } = updates;
      
      // Convert any remaining Date fields to strings for Supabase
      const updateData = {
        ...cleanUpdates,
        updated_at: new Date().toISOString()
      };
      
      const { data, error } = await supabase
        .from('electrodomesticos')
        .update(updateData)
        .eq('elec_id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating electrodomestico:', error);
        throw error;
      }
      
      // Transform back to our interface
      return {
        ...data,
        created_at: new Date(data.created_at),
        updated_at: new Date(data.updated_at)
      } as Electrodomestico;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al actualizar el electrodoméstico');
    },
  });
}

// Hook para eliminar un electrodoméstico
export function useDeleteElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const { data, error } = await supabase
        .from('electrodomesticos')
        .delete()
        .eq('elec_id', id);
      
      if (error) {
        console.error('Error deleting electrodomestico:', error);
        throw error;
      }
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al eliminar el electrodoméstico');
    },
  });
}

// Hook para obtener tipos de reparación
export function useTiposReparacion() {
  return useQuery({
    queryKey: ['tipos-reparacion'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tipo_reparacion')
        .select('*')
        .order('tipo_nombre');
      
      if (error) {
        console.error('Error fetching tipos reparacion:', error);
        throw error;
      }
      
      return data || [];
    },
  });
}

// Hook para obtener tickets
export function useTickets() {
  return useQuery({
    queryKey: ['tickets'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ticket')
        .select(`
          *,
          cliente:cliente_id (
            cli_nombre,
            cli_cedula,
            cli_telefono
          ),
          reparacion:rep_id (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          )
        `)
        .order('tic_fecha', { ascending: false });
      
      if (error) {
        console.error('Error fetching tickets:', error);
        throw error;
      }
      
      return data || [];
    },
  });
}

// Hook para crear una nueva reparación
export function useCreateReparacion() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { cliente_id: number; elec_id: number; rep_falla_ec: string }) => {
      const { data: result, error } = await supabase
        .from('reparacion')
        .insert([{
          cliente_id: data.cliente_id,
          elec_id: data.elec_id,
          rep_falla_ec: data.rep_falla_ec,
        }])
        .select()
        .single();
      
      if (error) {
        console.error('Error creating reparacion:', error);
        throw error;
      }
      
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reparaciones'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones-con-estado'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Error al crear la reparación');
    },
  });
}

// Hook para crear detalle de reparación
export function useCreateReparacionDetalle() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: {
      tic_id: number;
      rep_id: number;
      elec_id: number;
      tipo_reparacion_id: number;
      falla_reparada: string;
      notas_tecnico?: string;
      costo_reparacion: number;
      producto_usado_id?: number;
      cantidad_usada?: number;
    }) => {
      console.log('🔧 Creating reparacion detalle:', data);
      
      const createdBy = await getCurrentUserName();
      
      const { data: result, error } = await supabase
        .from('reparacion_detalle')
        .insert({
          tic_id: data.tic_id,
          rep_id: data.rep_id,
          elec_id: data.elec_id,
          tipo_reparacion_id: data.tipo_reparacion_id,
          falla_reparada: data.falla_reparada,
          notas_tecnico: data.notas_tecnico,
          costo_reparacion: data.costo_reparacion,
          producto_usado_id: data.producto_usado_id,
          cantidad_usada: data.cantidad_usada,
          creado_por: createdBy
        })
        .select()
        .single();
      
      if (error) {
        console.error('❌ Error creating reparacion detalle:', error);
        throw error;
      }
      
      console.log('✅ Reparacion detalle created:', result);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reparaciones-detalle'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones-con-estado'] });
    },
    onError: (error) => {
      console.error('❌ Mutation error:', error);
      toast.error('Error al crear el detalle de reparación');
    },
  });
}
