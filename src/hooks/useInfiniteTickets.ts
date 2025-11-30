import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 36; // 3 páginas de 12 registros

export function useInfiniteTickets(searchTerm: string = '') {
  return useInfiniteQuery({
    queryKey: ['tickets-infinite', searchTerm],
    enabled: true,
    queryFn: async ({ pageParam = 0 }) => {
      let query = supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          tic_note,
          cliente_id,
          elec_id,
          rep_id,
          creado_por,
          cliente:cliente_id (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2
          ),
          electrodomesticos:ticket_electrodomestico(
            elec_id,
            electrodomestico:electrodomesticos(
              elec_id,
              elec_nombre_obj,
              modelo,
              elec_falla,
              elec_ubicacion,
              entregas:entregas(entrega_id, fecha_entrega),
              reparaciones:reparacion_detalle(detalle_id, tipo_reparacion_id)
            )
          ),
          reparacion:rep_id (
            rep_id,
            rep_fecha_fin
          )
        `, { count: 'exact' })
        .order('tic_fecha', { ascending: false });

      // Apply progressive search filter with partial terms including relations
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        const numericValue = parseInt(searchValue);
        
        // Build main table conditions
        const mainConditions = [
          `tic_note.ilike.%${searchValue}%`,
          `creado_por.ilike.%${searchValue}%`
        ];
        
        // Add numeric search for IDs if applicable
        if (!isNaN(numericValue)) {
          mainConditions.push(`tic_id.eq.${numericValue}`);
          mainConditions.push(`cliente_id.eq.${numericValue}`);
        }
        
        // Apply main conditions
        query = query.or(mainConditions.join(','));
        
        // Add cliente filter conditions using foreign table syntax
        query = query.or(
          `cli_nombre.ilike.%${searchValue}%,` +
          `cli_cedula.ilike.%${searchValue}%,` +
          `cli_telefono.ilike.%${searchValue}%,` +
          `cli_telefono2.ilike.%${searchValue}%`,
          { foreignTable: 'cliente' }
        );
      }

      const from = pageParam * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      // Transform data to flatten electrodomesticos and calculate stats
      const transformedData = data?.map(ticket => {
        const electrodomesticos = ticket.electrodomesticos?.map((te: any) => te.electrodomestico).filter(Boolean) || [];
        const totalElectrodomesticos = electrodomesticos.length;
        
        // Count delivered appliances
        const deliveredCount = electrodomesticos.filter((elec: any) => 
          elec.entregas && elec.entregas.length > 0
        ).length;
        
        // Count repaired appliances (tipo_reparacion_id = 2 means completed)
        const repairedCount = electrodomesticos.filter((elec: any) => 
          elec.reparaciones && elec.reparaciones.some((rep: any) => rep.tipo_reparacion_id === 2)
        ).length;
        
        // Determine delivery status
        let deliveryStatus = 'notDelivered';
        if (deliveredCount === totalElectrodomesticos && totalElectrodomesticos > 0) {
          deliveryStatus = 'fullyDelivered';
        } else if (deliveredCount > 0) {
          deliveryStatus = 'partiallyDelivered';
        }
        
        return {
          ...ticket,
          electrodomesticos,
          totalElectrodomesticos,
          deliveredCount,
          repairedCount,
          deliveryStatus
        };
      }) || [];

      return {
        data: transformedData,
        count: count || 0,
        nextPage: data && data.length === PAGE_SIZE ? pageParam + 1 : undefined,
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    gcTime: 1000 * 60 * 10,
  });
}


// Hook para estadísticas de tickets
export function useTicketsStats() {
  return useQuery({
    queryKey: ['tickets-stats'],
    queryFn: async () => {
      // Total tickets
      const { count: totalCount } = await supabase
        .from('ticket')
        .select('tic_id', { count: 'exact', head: true });

      // Pending tickets (without completed repair)
      const { data: allTickets } = await supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          ticket_electrodomestico(
            electrodomestico:electrodomesticos(
              reparaciones:reparacion_detalle(tipo_reparacion_id)
            )
          )
        `);

      // Count tickets with all appliances completed (tipo_reparacion_id = 2)
      const completedCount = allTickets?.filter(ticket => {
        const electrodomesticos = ticket.ticket_electrodomestico?.map((te: any) => te.electrodomestico) || [];
        if (electrodomesticos.length === 0) return false;
        return electrodomesticos.every((elec: any) => 
          elec?.reparaciones?.some((rep: any) => rep.tipo_reparacion_id === 2)
        );
      }).length || 0;

      // Count pending tickets (not all completed)
      const pendingCount = (totalCount || 0) - completedCount;

      // Delayed tickets (created more than 7 days ago without completion)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      const delayedCount = allTickets?.filter(ticket => {
        const ticketDate = new Date(ticket.tic_fecha || '');
        const isOld = ticketDate < sevenDaysAgo;
        const electrodomesticos = ticket.ticket_electrodomestico?.map((te: any) => te.electrodomestico) || [];
        const isNotCompleted = !electrodomesticos.every((elec: any) => 
          elec?.reparaciones?.some((rep: any) => rep.tipo_reparacion_id === 2)
        );
        return isOld && isNotCompleted;
      }).length || 0;

      return {
        totalTickets: totalCount || 0,
        pendingTickets: pendingCount,
        completedTickets: completedCount,
        delayedTickets: delayedCount,
      };
    },
    staleTime: 1000 * 60 * 10,
  });
}
