import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 12;

export function usePaginatedTickets(
  searchTerm: string = '', 
  sortBy: string = 'fecha_desc',
  ticketIdFilter: string = '',
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['tickets-paginated', searchTerm, sortBy, ticketIdFilter, currentPage],
    queryFn: async () => {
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
          electrodomesticos:ticket_electrodomestico (
            elec_id,
            electrodomestico:elec_id (
              elec_id,
              elec_nombre_obj,
              modelo,
              elec_falla,
              elec_ubicacion,
              entregas:entregas(entrega_id, fecha_entrega, monto_pagado),
              reparaciones:reparacion_detalle(detalle_id, tipo_reparacion_id, fecha_reparacion)
            )
          )
        `, { count: 'exact' });

      // Filter by specific ticket ID
      if (ticketIdFilter && ticketIdFilter.trim()) {
        const ticketId = parseInt(ticketIdFilter);
        if (!isNaN(ticketId)) {
          query = query.eq('tic_id', ticketId);
        }
      }
      
      // Apply general search filter with client and equipment subqueries
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        const numericValue = parseInt(searchValue);
        
        // Build main conditions
        const conditions = [
          `tic_note.ilike.%${searchValue}%`,
          `creado_por.ilike.%${searchValue}%`
        ];
        
        // Add numeric search for ticket ID if applicable
        if (!isNaN(numericValue)) {
          conditions.push(`tic_id.eq.${numericValue}`);
        }
        
        // Search for matching clients
        let clienteConditions = `cli_nombre.ilike.%${searchValue}%,cli_telefono.ilike.%${searchValue}%`;
        if (!isNaN(numericValue)) {
          clienteConditions += `,cli_cedula.eq.${numericValue}`;
        }
        
        const { data: matchingClientes } = await supabase
          .from('cliente')
          .select('cliente_id')
          .or(clienteConditions);
        
        const clienteIds = matchingClientes?.map(c => c.cliente_id) || [];
        if (clienteIds.length > 0) {
          conditions.push(`cliente_id.in.(${clienteIds.join(',')})`);
        }
        
        // Search for matching electrodomesticos
        const { data: matchingElec } = await supabase
          .from('electrodomesticos')
          .select('elec_id')
          .or(`elec_nombre_obj.ilike.%${searchValue}%,modelo.ilike.%${searchValue}%,elec_falla.ilike.%${searchValue}%`);
        
        const elecIds = matchingElec?.map(e => e.elec_id) || [];
        if (elecIds.length > 0) {
          // Find tickets that have these electrodomesticos
          const { data: ticketsWithElec } = await supabase
            .from('ticket_electrodomestico')
            .select('ticket_id')
            .in('elec_id', elecIds);
          
          const ticketIds = ticketsWithElec?.map(te => te.ticket_id) || [];
          if (ticketIds.length > 0) {
            conditions.push(`tic_id.in.(${ticketIds.join(',')})`);
          }
        }
        
        query = query.or(conditions.join(','));
      }

      // Apply sorting
      switch (sortBy) {
        case 'fecha_asc':
          query = query.order('tic_fecha', { ascending: true });
          break;
        case 'fecha_desc':
          query = query.order('tic_fecha', { ascending: false });
          break;
        case 'ticket':
          query = query.order('tic_id', { ascending: true });
          break;
        case 'cliente':
          // For client sorting, we'll handle it client-side after fetching
          query = query.order('tic_fecha', { ascending: false });
          break;
        default:
          query = query.order('tic_fecha', { ascending: false });
      }

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      // Transform the data to flatten electrodomesticos and calculate delivery/repair stats
      let transformedData = (data || []).map(ticket => {
        const electrodomesticos = ticket.electrodomesticos
          ?.map((te: any) => te.electrodomestico)
          .filter(Boolean) || [];
        
        const totalElectrodomesticos = electrodomesticos.length;
        
        // Count delivered appliances (those with at least one entrega)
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
        
        // Enrich electrodomesticos with delivery and repair info
        const enrichedElectrodomesticos = electrodomesticos.map((elec: any) => ({
          ...elec,
          isDelivered: elec.entregas && elec.entregas.length > 0,
          deliveryInfo: elec.entregas?.[0],
          hasRepair: elec.reparaciones && elec.reparaciones.length > 0,
          isRepaired: elec.reparaciones && elec.reparaciones.some((rep: any) => rep.tipo_reparacion_id === 2)
        }));
        
        return {
          ...ticket,
          electrodomesticos: enrichedElectrodomesticos,
          deliveryStatus,
          deliveredCount,
          totalElectrodomesticos,
          repairedCount
        };
      });

      // Data is already filtered by server-side queries
      let finalData = transformedData;

      // Client-side sorting for cliente if needed
      if (sortBy === 'cliente') {
        finalData = [...transformedData].sort((a, b) => 
          (a.cliente?.cli_nombre || '').localeCompare(b.cliente?.cli_nombre || '')
        );
      }

      return {
        data: finalData,
        count: count || 0,
        totalPages: Math.ceil((count || 0) / PAGE_SIZE),
      };
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
}

export function useTicketsStats() {
  return useQuery({
    queryKey: ['tickets-stats'],
    queryFn: async () => {
      // Total tickets
      const { count: totalCount } = await supabase
        .from('ticket')
        .select('tic_id', { count: 'exact', head: true });

      // Get tickets with repair status for pending/completed/delayed counts
      const { data: ticketsWithRepairs } = await supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          reparacion:rep_id (
            rep_id,
            reparacion_estado (
              est_rep_id,
              estado_rep (
                est_rep_estado
              )
            )
          )
        `);

      let pendingCount = 0;
      let completedCount = 0;
      let delayedCount = 0;

      const now = new Date();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      ticketsWithRepairs?.forEach((ticket: any) => {
        const ticketDate = new Date(ticket.tic_fecha);
        const isDelayed = ticketDate < sevenDaysAgo;
        
        const repairStates = ticket.reparacion?.reparacion_estado || [];
        const latestState = repairStates[repairStates.length - 1];
        const currentState = latestState?.estado_rep?.est_rep_estado;

        if (currentState === 'Entregado') {
          completedCount++;
        } else if (isDelayed) {
          delayedCount++;
        } else {
          pendingCount++;
        }
      });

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
