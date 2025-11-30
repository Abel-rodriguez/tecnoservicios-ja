import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

/**
 * Hook para obtener el costo total de las reparaciones de un ticket
 */
export function useReparacionCostos(ticketId?: number) {
  return useQuery({
    queryKey: ['reparacion-costos', ticketId],
    queryFn: async () => {
      if (!ticketId) return { costos: [], totalCosto: 0 };

      const { data, error } = await supabase
        .from('reparacion_detalle')
        .select(`
          detalle_id,
          elec_id,
          costo_reparacion,
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj
          )
        `)
        .eq('tic_id', ticketId);

      if (error) throw error;

      const totalCosto = data?.reduce((sum, item) => sum + (item.costo_reparacion || 0), 0) || 0;

      return {
        costos: data || [],
        totalCosto,
      };
    },
    enabled: !!ticketId,
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
}
