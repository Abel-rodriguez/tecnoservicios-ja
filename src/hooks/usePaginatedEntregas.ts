import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 12;

export function usePaginatedEntregas(
  searchTerm: string = '', 
  sortBy: string = 'fecha_desc',
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['entregas-paginated', searchTerm, sortBy, currentPage],
    queryFn: async () => {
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
        `, { count: 'exact' });

      // Apply search filter with subqueries for related data
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        const numericValue = parseInt(searchValue);
        
        // Build main conditions for entregas table
        const mainConditions = [
          `entregado_por.ilike.%${searchValue}%`,
          `recibido_por.ilike.%${searchValue}%`,
          `notas.ilike.%${searchValue}%`
        ];
        
        // Add numeric search for IDs
        if (!isNaN(numericValue)) {
          mainConditions.push(`entrega_id.eq.${numericValue}`);
          mainConditions.push(`ticket_id.eq.${numericValue}`);
          mainConditions.push(`elec_id.eq.${numericValue}`);
        }
        
        // Search for matching clients
        const { data: matchingClientes } = await supabase
          .from('cliente')
          .select('cliente_id');
        
        let clienteConditions = `cli_nombre.ilike.%${searchValue}%,cli_telefono.ilike.%${searchValue}%`;
        if (!isNaN(numericValue)) {
          clienteConditions += `,cli_cedula.eq.${numericValue}`;
        }
        
        const { data: clientesFiltered } = await supabase
          .from('cliente')
          .select('cliente_id')
          .or(clienteConditions);
        
        const clienteIds = clientesFiltered?.map(c => c.cliente_id) || [];
        
        // Search for tickets belonging to matching clients
        let ticketIds: number[] = [];
        if (clienteIds.length > 0) {
          const { data: matchingTickets } = await supabase
            .from('ticket')
            .select('tic_id')
            .in('cliente_id', clienteIds);
          ticketIds = matchingTickets?.map(t => t.tic_id) || [];
        }
        
        // Search for matching electrodomesticos
        const { data: matchingElec } = await supabase
          .from('electrodomesticos')
          .select('elec_id')
          .or(`elec_nombre_obj.ilike.%${searchValue}%,modelo.ilike.%${searchValue}%`);
        const elecIds = matchingElec?.map(e => e.elec_id) || [];
        
        // Combine all conditions
        if (ticketIds.length > 0) {
          mainConditions.push(`ticket_id.in.(${ticketIds.join(',')})`);
        }
        if (elecIds.length > 0) {
          mainConditions.push(`elec_id.in.(${elecIds.join(',')})`);
        }
        
        if (mainConditions.length > 0) {
          query = query.or(mainConditions.join(','));
        }
      }

      // Apply sorting
      switch (sortBy) {
        case 'fecha_asc':
          query = query.order('fecha_entrega', { ascending: true });
          break;
        case 'fecha_desc':
          query = query.order('fecha_entrega', { ascending: false });
          break;
        case 'monto_desc':
          query = query.order('monto_pagado', { ascending: false });
          break;
        case 'monto_asc':
          query = query.order('monto_pagado', { ascending: true });
          break;
        case 'ticket':
          query = query.order('ticket_id', { ascending: false });
          break;
        case 'cliente':
          // Client sorting will be handled after data fetch
          query = query.order('fecha_entrega', { ascending: false });
          break;
        default:
          query = query.order('fecha_entrega', { ascending: false });
      }

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      // Data is already filtered by server-side queries
      let filteredData = data || [];
      
      // Client-side sort by cliente if needed
      if (sortBy === 'cliente') {
        filteredData = [...filteredData].sort((a: any, b: any) => 
          (a.ticket?.cliente?.cli_nombre || '').localeCompare(b.ticket?.cliente?.cli_nombre || '')
        );
      }

      return {
        data: filteredData,
        count: count || 0,
        totalPages: Math.ceil((count || 0) / PAGE_SIZE),
      };
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
}

export function useEntregasStats() {
  return useQuery({
    queryKey: ['entregas-stats'],
    queryFn: async () => {
      const { count: totalCount } = await supabase
        .from('entregas')
        .select('entrega_id', { count: 'exact', head: true });

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      const { count: todayCount } = await supabase
        .from('entregas')
        .select('entrega_id', { count: 'exact', head: true })
        .gte('fecha_entrega', today.toISOString())
        .lt('fecha_entrega', tomorrow.toISOString());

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
