
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getCurrentUserName } from '@/utils/userUtils';

// Hook optimizado para lista de tickets (adaptado al esquema actual)
export function useTicketsListOptimized() {
  return useQuery({
    queryKey: ['tickets-list-optimized'],
    queryFn: async () => {
      console.log('🎫 Fetching optimized tickets list...');
      
      const { data, error } = await supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          tic_note,
          cliente_id,
          rep_id,
          elec_id,
          cliente!inner (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2
          ),
          reparacion (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          ),
          electrodomesticos (
            elec_id,
            elec_nombre_obj,
            modelo,
            elec_falla,
            elec_ubicacion
          )
        `)
        .order('tic_fecha', { ascending: false });

      if (error) {
        console.error('❌ Error fetching tickets list:', error);
        toast.error(`Error al cargar tickets: ${error.message}`);
        throw error;
      }

      console.log('✅ Optimized tickets list loaded:', data?.length || 0);
      return data || [];
    },
    staleTime: 2 * 60 * 1000, // 2 minutos
    gcTime: 5 * 60 * 1000, // 5 minutos
    refetchOnWindowFocus: false,
  });
}

// Hook optimizado para detalles completos de ticket
export function useTicketDetailsOptimized(ticketId?: number) {
  return useQuery({
    queryKey: ['ticket-details-optimized', ticketId],
    queryFn: async () => {
      if (!ticketId) return null;
      
      console.log('🔍 Fetching optimized ticket details for ID:', ticketId);
      
      // Obtener datos principales del ticket
      const { data: ticketData, error: ticketError } = await supabase
        .from('ticket')
        .select(`
          *,
          cliente!inner (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2
          ),
          reparacion (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          ),
          electrodomesticos (
            elec_id,
            elec_nombre_obj,
            modelo,
            elec_falla,
            elec_ubicacion
          )
        `)
        .eq('tic_id', ticketId)
        .single();

      if (ticketError) {
        console.error('❌ Error fetching ticket details:', ticketError);
        throw ticketError;
      }

      // Obtener todos los electrodomésticos del cliente para el manager
      let allElectrodomesticos = [];
      if (ticketData?.cliente?.cliente_id) {
        const { data: elecData, error: allElecError } = await supabase
          .from('electrodomesticos')
          .select('*')
          .eq('cliente_id', ticketData.cliente.cliente_id);

        if (allElecError) {
          console.warn('⚠️ Error fetching client appliances:', allElecError);
        } else {
          allElectrodomesticos = elecData || [];
        }
      }

      console.log('✅ Optimized ticket details loaded');

      return {
        ticket: ticketData,
        cliente: ticketData?.cliente || null,
        reparacion: ticketData?.reparacion || null,
        electrodomesticos: allElectrodomesticos
      };
    },
    enabled: !!ticketId,
    staleTime: 30 * 1000, // 30 segundos
    gcTime: 2 * 60 * 1000, // 2 minutos
  });
}

// Hook optimizado para eliminar ticket
export function useDeleteTicketOptimized() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (ticketId: number) => {
      console.log('🗑️ Deleting ticket:', ticketId);
      
      const { error } = await supabase
        .from('ticket')
        .delete()
        .eq('tic_id', ticketId);

      if (error) {
        console.error('❌ Error deleting ticket:', error);
        toast.error(`Error al eliminar ticket: ${error.message}`);
        throw error;
      }

      console.log('✅ Ticket deleted successfully');
      return ticketId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-list-optimized'] });
      toast.success("Ticket eliminado exitosamente");
    },
  });
}

// Hook para crear ticket con electrodoméstico (adaptado al esquema actual)
export function useCreateTicketWithSingleAppliance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (ticketData: {
      cliente_id: number;
      rep_id: number;
      elec_id: number;
      tic_note?: string;
    }) => {
      console.log('🎫 Creating ticket with single appliance:', ticketData);
      
      const createdBy = await getCurrentUserName();
      
      // Crear ticket con un solo electrodoméstico
      const { data: ticket, error: ticketError } = await supabase
        .from('ticket')
        .insert({
          cliente_id: ticketData.cliente_id,
          rep_id: ticketData.rep_id,
          elec_id: ticketData.elec_id,
          tic_note: ticketData.tic_note,
          creado_por: createdBy
        })
        .select()
        .single();

      if (ticketError) {
        console.error('❌ Error creating ticket:', ticketError);
        toast.error(`Error al crear ticket: ${ticketError.message}`);
        throw ticketError;
      }

      console.log('✅ Ticket created successfully');
      toast.success(`Ticket creado exitosamente`);
      
      return ticket;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-list-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
}

// Hook para actualizar el electrodoméstico de un ticket
export function useUpdateTicketAppliance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ticketId, elecId }: { ticketId: number; elecId: number }) => {
      console.log('🔄 Updating ticket appliance:', { ticketId, elecId });
      
      const { error } = await supabase
        .from('ticket')
        .update({ elec_id: elecId })
        .eq('tic_id', ticketId);

      if (error) {
        console.error('❌ Error updating ticket appliance:', error);
        toast.error(`Error al actualizar electrodoméstico: ${error.message}`);
        throw error;
      }

      console.log('✅ Ticket appliance updated successfully');
      toast.success("Electrodoméstico del ticket actualizado exitosamente");
      return { ticketId, elecId };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['ticket-details-optimized', variables.ticketId] });
      queryClient.invalidateQueries({ queryKey: ['tickets-list-optimized'] });
    },
  });
}

// Hooks placeholders para compatibilidad futura (cuando se implemente el esquema completo)
export function useAddElectrodomesticoToTicket() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ticketId, elecId }: { ticketId: number; elecId: number }) => {
      console.log('⚠️ Multi-appliance functionality not yet available. Using single appliance update.');
      
      // Por ahora, actualizar el electrodoméstico principal del ticket
      const { error } = await supabase
        .from('ticket')
        .update({ elec_id: elecId })
        .eq('tic_id', ticketId);

      if (error) {
        console.error('❌ Error updating ticket appliance:', error);
        toast.error(`Error al actualizar electrodoméstico: ${error.message}`);
        throw error;
      }

      console.log('✅ Ticket appliance updated (placeholder for multi-appliance)');
      toast.success("Electrodoméstico del ticket actualizado");
      return { ticketId, elecId };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['ticket-details-optimized', variables.ticketId] });
      queryClient.invalidateQueries({ queryKey: ['tickets-list-optimized'] });
    },
  });
}

export function useRemoveElectrodomesticoFromTicket() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ticketId, elecId }: { ticketId: number; elecId: number }) => {
      console.log('⚠️ Multi-appliance functionality not yet available. Cannot remove appliance from ticket.');
      toast.info("La funcionalidad de múltiples electrodomésticos no está disponible aún");
      throw new Error("Multi-appliance functionality not implemented yet");
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['ticket-details-optimized', variables.ticketId] });
      queryClient.invalidateQueries({ queryKey: ['tickets-list-optimized'] });
    },
  });
}
