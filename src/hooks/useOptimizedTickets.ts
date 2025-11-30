
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook ultra-optimizado para lista de tickets
export function useTicketsList() {
  return useQuery({
    queryKey: ['tickets-list'],
    queryFn: async () => {
      console.log('🎫 Fetching tickets list (optimized)...');
      
      const { data, error, count } = await supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          cliente:cliente_id (cli_nombre),
          electrodomestico:elec_id (elec_nombre_obj),
          reparacion:rep_id (rep_fecha_fin)
        `, { count: 'exact' })
        .order('tic_fecha', { ascending: false })
        .limit(100);

      if (error) {
        console.error('❌ Error fetching tickets list:', error);
        toast.error(`Error al cargar tickets: ${error.message}`);
        throw error;
      }

      console.log('✅ Tickets list loaded:', count || data?.length || 0);
      return data || [];
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

// Hook para obtener detalles completos de un ticket específico (solo cuando se necesite)
export function useTicketDetails(ticketId?: number) {
  return useQuery({
    queryKey: ['ticket-details', ticketId],
    queryFn: async () => {
      if (!ticketId) return null;
      
      console.log('🔍 Fetching ticket details for ID:', ticketId);
      
      const { data: ticket, error } = await supabase
        .from('ticket')
        .select(`
          *,
          creado_por,
          cliente:cliente_id (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2,
            creado_por
          ),
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj,
            modelo,
            elec_falla,
            elec_ubicacion,
            creado_por
          ),
          reparacion:rep_id (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          )
        `)
        .eq('tic_id', ticketId)
        .single();

      if (error) {
        console.error('❌ Error fetching ticket details:', error);
        throw error;
      }

      console.log('✅ Ticket details loaded');
      return ticket;
    },
    enabled: !!ticketId,
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
}

// Hook para eliminar ticket
export function useDeleteTicket() {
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
      queryClient.invalidateQueries({ queryKey: ['tickets-list'] });
      toast.success("Ticket eliminado exitosamente");
    },
  });
}
