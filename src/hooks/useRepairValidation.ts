import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useRepairValidation = (elecId?: number, ticketId?: number) => {
  return useQuery({
    queryKey: ['repair-validation', elecId, ticketId],
    queryFn: async () => {
      if (!elecId) return { hasActiveRepair: false, repairDetails: null };
      
      const { data, error } = await supabase.rpc('check_electrodomestico_repair_exists', {
        p_elec_id: elecId,
        p_ticket_id: ticketId || null
      });
      
      if (error) {
        console.error('Error checking repair validation:', error);
        throw error;
      }
      
      // If has active repair, get details
      if (data) {
        const { data: repairDetails, error: detailsError } = await supabase
          .from('reparacion_detalle')
          .select(`
            detalle_id,
            rep_id,
            tic_id,
            tipo_reparacion_id,
            falla_reparada,
            fecha_reparacion,
            tipo_reparacion:tipo_reparacion_id (
              tipo_nombre,
              tipo_descripcion
            ),
            ticket:tic_id (
              tic_id,
              tic_fecha
            )
          `)
          .eq('elec_id', elecId)
          .order('fecha_reparacion', { ascending: false })
          .limit(1)
          .single();
        
        if (detailsError && detailsError.code !== 'PGRST116') {
          console.error('Error fetching repair details:', detailsError);
        }
        
        return { 
          hasActiveRepair: true, 
          repairDetails: repairDetails || null 
        };
      }
      
      return { hasActiveRepair: false, repairDetails: null };
    },
    enabled: !!elecId,
    staleTime: 10000, // 10 seconds
  });
};

export const useTicketRepairValidation = (ticketId?: number, elecId?: number) => {
  return useQuery({
    queryKey: ['ticket-repair-validation', ticketId, elecId],
    queryFn: async () => {
      if (!ticketId || !elecId) return { hasRepairInTicket: false };
      
      const { data, error } = await supabase.rpc('check_ticket_electrodomestico_repair_exists', {
        p_ticket_id: ticketId,
        p_elec_id: elecId
      });
      
      if (error) {
        console.error('Error checking ticket repair validation:', error);
        throw error;
      }
      
      return { hasRepairInTicket: !!data };
    },
    enabled: !!ticketId && !!elecId,
    staleTime: 10000, // 10 seconds
  });
};

export const useRepairTypes = () => {
  return useQuery({
    queryKey: ['repair-types'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tipo_reparacion')
        .select('*')
        .order('tipo_id');
      
      if (error) throw error;
      return data || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};