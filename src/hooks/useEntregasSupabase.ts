
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook para obtener todas las entregas (tickets con reparaciones finalizadas)
export function useEntregasSupabase() {
  return useQuery({
    queryKey: ['entregas-supabase'],
    queryFn: async () => {
      console.log('📦 Fetching entregas from Supabase...');
      
      const { data, error } = await supabase
        .from('entregas')
        .select(`
          *,
          ticket:ticket_id (
            tic_id,
            tic_fecha,
            cliente:cliente_id (
              cliente_id,
              cli_nombre,
              cli_cedula,
              cli_telefono
            )
          ),
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj,
            modelo
          ),
          usuario_entrego:entregado_por (
            usuario_id,
            nombre,
            apellido,
            username
          )
        `)
        .order('fecha_entrega', { ascending: false });

      if (error) {
        console.error('❌ Error fetching entregas:', error);
        toast.error(`Error al cargar entregas: ${error.message}`);
        throw error;
      }

      console.log('✅ Entregas loaded from Supabase:', data?.length || 0);
      return data || [];
    },
    retry: 1,
    retryDelay: 2000,
    staleTime: 30000,
  });
}

// Hook para registrar una entrega
export function useCreateEntregaSupabase() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (entregaData: any) => {
      console.log('📦 Registering entrega in Supabase:', entregaData);
      
      // Actualizar el ticket con una nota de entrega
      const currentDate = new Date().toLocaleString();
      const entregaNote = `${entregaData.tic_note || ''}\n[ENTREGADO] ${currentDate}`;
      
      const { data, error } = await supabase
        .from('ticket')
        .update({ tic_note: entregaNote })
        .eq('tic_id', entregaData.ticketId)
        .select(`
          *,
          cliente:cliente_id (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono
          ),
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj,
            modelo
          ),
          reparacion:rep_id (
            rep_id,
            rep_falla_ec,
            rep_fecha_fin
          )
        `)
        .single();

      if (error) {
        console.error('❌ Error registering entrega:', error);
        toast.error(`Error al registrar entrega: ${error.message}`);
        throw error;
      }

      console.log('✅ Entrega registered successfully in Supabase');
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      queryClient.invalidateQueries({ queryKey: ['entregas-supabase'] });
      toast.success("Entrega registrada exitosamente");
    },
  });
}
