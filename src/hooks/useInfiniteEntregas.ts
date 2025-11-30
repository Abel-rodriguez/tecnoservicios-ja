import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 36; // 3 páginas de 12 registros

export function useInfiniteEntregas(searchTerm: string = '') {
  return useInfiniteQuery({
    queryKey: ['entregas-infinite', searchTerm],
    enabled: true,
    queryFn: async ({ pageParam = 0 }) => {
      const searchValue = searchTerm?.trim() || '';
      
      // Si hay búsqueda, necesitamos usar subqueries para filtrar correctamente
      if (searchValue) {
        // Primero obtenemos las entregas que coinciden directamente
        const mainConditions = [
          `notas.ilike.%${searchValue}%`,
          `entregado_por.ilike.%${searchValue}%`,
          `recibido_por.ilike.%${searchValue}%`
        ];
        
        const numericValue = parseInt(searchValue);
        if (!isNaN(numericValue)) {
          mainConditions.push(`entrega_id.eq.${numericValue}`);
          mainConditions.push(`ticket_id.eq.${numericValue}`);
          mainConditions.push(`elec_id.eq.${numericValue}`);
        }

        // Search for matching clients first
        let clienteConditions = `cli_nombre.ilike.%${searchValue}%,cli_telefono.ilike.%${searchValue}%`;
        if (!isNaN(numericValue)) {
          clienteConditions += `,cli_cedula.eq.${numericValue}`;
        }
        
        const { data: matchingClientes } = await supabase
          .from('cliente')
          .select('cliente_id')
          .or(clienteConditions);
        
        const clienteIds = matchingClientes?.map(c => c.cliente_id) || [];
        
        // Get tickets for matching clients
        let matchingTickets: any[] = [];
        if (clienteIds.length > 0) {
          const { data } = await supabase
            .from('ticket')
            .select('tic_id')
            .in('cliente_id', clienteIds);
          matchingTickets = data || [];
        }

        // Obtener electrodomesticos que coinciden
        const { data: matchingElec } = await supabase
          .from('electrodomesticos')
          .select('elec_id')
          .or(`elec_nombre_obj.ilike.%${searchValue}%,modelo.ilike.%${searchValue}%`);

        const ticketIds = matchingTickets?.map(t => t.tic_id) || [];
        const elecIds = matchingElec?.map(e => e.elec_id) || [];

        // Construir query principal
        let query = supabase
          .from('entregas')
          .select(`
            entrega_id,
            ticket_id,
            elec_id,
            fecha_entrega,
            monto_pagado,
            fecha_vencimiento_garantia,
            entregado_por,
            recibido_por,
            notas,
            created_at,
            ticket:ticket_id(
              tic_id,
              cliente:cliente_id(
                cliente_id,
                cli_nombre,
                cli_cedula,
                cli_telefono
              )
            ),
            electrodomestico:elec_id(
              elec_id,
              elec_nombre_obj,
              modelo
            ),
            abonos:abonos_entrega(
              abono_id,
              monto_abonado,
              fecha_abono
            )
          `, { count: 'exact' })
          .order('fecha_entrega', { ascending: false });

        // Combinar todas las condiciones
        const allConditions = [...mainConditions];
        if (ticketIds.length > 0) {
          allConditions.push(`ticket_id.in.(${ticketIds.join(',')})`);
        }
        if (elecIds.length > 0) {
          allConditions.push(`elec_id.in.(${elecIds.join(',')})`);
        }

        if (allConditions.length > 0) {
          query = query.or(allConditions.join(','));
        }

        const from = pageParam * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;
        query = query.range(from, to);

        const { data, error, count } = await query;
        if (error) throw error;

        return {
          data: data || [],
          count: count || 0,
          nextPage: data && data.length === PAGE_SIZE ? pageParam + 1 : undefined,
        };
      } else {
        // Sin búsqueda, traer todos los datos
        let query = supabase
          .from('entregas')
          .select(`
            entrega_id,
            ticket_id,
            elec_id,
            fecha_entrega,
            monto_pagado,
            fecha_vencimiento_garantia,
            entregado_por,
            recibido_por,
            notas,
            created_at,
            ticket:ticket_id(
              tic_id,
              cliente:cliente_id(
                cliente_id,
                cli_nombre,
                cli_cedula,
                cli_telefono
              )
            ),
            electrodomestico:elec_id(
              elec_id,
              elec_nombre_obj,
              modelo
            ),
            abonos:abonos_entrega(
              abono_id,
              monto_abonado,
              fecha_abono
            )
          `, { count: 'exact' })
          .order('fecha_entrega', { ascending: false });

        const from = pageParam * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;
        query = query.range(from, to);

        const { data, error, count } = await query;
        if (error) throw error;

        return {
          data: data || [],
          count: count || 0,
          nextPage: data && data.length === PAGE_SIZE ? pageParam + 1 : undefined,
        };
      }
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    gcTime: 1000 * 60 * 10,
  });
}


// Hook para estadísticas de entregas
export function useEntregasStats() {
  return useQuery({
    queryKey: ['entregas-stats'],
    queryFn: async () => {
      // Total deliveries
      const { count: totalCount } = await supabase
        .from('entregas')
        .select('entrega_id', { count: 'exact', head: true });

      // Today's deliveries
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      const { count: todayCount } = await supabase
        .from('entregas')
        .select('entrega_id', { count: 'exact', head: true })
        .gte('fecha_entrega', today.toISOString())
        .lt('fecha_entrega', tomorrow.toISOString());

      // This week's deliveries
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      
      const { count: weekCount } = await supabase
        .from('entregas')
        .select('entrega_id', { count: 'exact', head: true })
        .gte('fecha_entrega', startOfWeek.toISOString());

      return {
        totalDeliveries: totalCount || 0,
        todayDeliveries: todayCount || 0,
        weekDeliveries: weekCount || 0,
      };
    },
    staleTime: 1000 * 60 * 10,
  });
}
