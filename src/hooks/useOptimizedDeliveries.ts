
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook optimizado para obtener entregas con datos mínimos para la lista
export function useDeliveriesList() {
  return useQuery({
    queryKey: ['deliveries-list'],
    queryFn: async () => {
      console.log('📦 Fetching deliveries list (optimized)...');
      
      const { data, error } = await supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          tic_note,
          cliente:cliente_id (
            cli_nombre,
            cli_cedula,
            cli_telefono
          ),
          ticket_electrodomesticos:ticket_electrodomestico (
            electrodomestico:elec_id (
              elec_id,
              elec_nombre_obj,
              elec_ubicacion,
              modelo
            )
          ),
          reparacion:rep_id (
            rep_fecha_fin
          )
        `)
        .not('reparacion.rep_fecha_fin', 'is', null)
        .order('reparacion(rep_fecha_fin)', { ascending: false });

      if (error) {
        console.error('❌ Error fetching deliveries list:', error);
        toast.error(`Error al cargar entregas: ${error.message}`);
        throw error;
      }

      console.log('✅ Deliveries list loaded:', data?.length || 0);
      return data || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos
  });
}

// Hook para obtener detalles completos de una entrega específica
export function useDeliveryDetails(entregaId?: number) {
  return useQuery({
    queryKey: ['delivery-details', entregaId],
    queryFn: async () => {
      if (!entregaId) return null;
      
      console.log('🔍 Fetching delivery details for ID:', entregaId);
      
      const { data, error } = await supabase
        .from('ticket')
        .select(`
          *,
          cliente:cliente_id (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2
          ),
          ticket_electrodomesticos:ticket_electrodomestico (
            electrodomestico:elec_id (
              elec_id,
              elec_nombre_obj,
              modelo,
              elec_falla,
              elec_ubicacion,
              año_fabricacion
            )
          ),
          reparacion:rep_id (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          )
        `)
        .eq('tic_id', entregaId)
        .single();

      if (error) {
        console.error('❌ Error fetching delivery details:', error);
        throw error;
      }

      console.log('✅ Delivery details loaded');
      return data;
    },
    enabled: !!entregaId,
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
}

// Hook para registrar entrega
export function useCreateDelivery() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (entregaData: { ticketId: number; tic_note?: string }) => {
      console.log('📦 Registering delivery:', entregaData);
      
      const currentDate = new Date().toLocaleString();
      const entregaNote = `${entregaData.tic_note || ''}\n[ENTREGADO] ${currentDate}`;
      
      const { data, error } = await supabase
        .from('ticket')
        .update({ tic_note: entregaNote })
        .eq('tic_id', entregaData.ticketId)
        .select('tic_id')
        .single();

      if (error) {
        console.error('❌ Error registering delivery:', error);
        toast.error(`Error al registrar entrega: ${error.message}`);
        throw error;
      }

      console.log('✅ Delivery registered successfully');
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-list'] });
      queryClient.invalidateQueries({ queryKey: ['deliveries-list'] });
      toast.success("Entrega registrada exitosamente");
    },
  });
}
