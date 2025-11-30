import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 36; // 3 páginas de 12 registros

export function useInfiniteReparaciones(searchTerm: string = '') {
  return useInfiniteQuery({
    queryKey: ['reparaciones-infinite', searchTerm],
    enabled: true,
    queryFn: async ({ pageParam = 0 }) => {
      const searchValue = searchTerm?.trim() || '';
      
      if (searchValue) {
        // Build main conditions
        const mainConditions = [
          `falla_reparada.ilike.%${searchValue}%`,
          `notas_tecnico.ilike.%${searchValue}%`,
          `creado_por.ilike.%${searchValue}%`
        ];
        
        const numericValue = parseInt(searchValue);
        if (!isNaN(numericValue)) {
          mainConditions.push(`detalle_id.eq.${numericValue}`);
          mainConditions.push(`rep_id.eq.${numericValue}`);
          mainConditions.push(`tic_id.eq.${numericValue}`);
          mainConditions.push(`elec_id.eq.${numericValue}`);
        }

        // Get matching reparaciones (via cliente)
        const { data: matchingReps } = await supabase
          .from('reparacion')
          .select('rep_id')
          .or(
            `cliente.cli_nombre.ilike.%${searchValue}%,` +
            `cliente.cli_cedula.ilike.%${searchValue}%,` +
            `cliente.cli_telefono.ilike.%${searchValue}%`,
            { foreignTable: 'cliente' }
          );

        // Get matching tickets (via cliente)
        const { data: matchingTickets } = await supabase
          .from('ticket')
          .select('tic_id')
          .or(
            `cliente.cli_nombre.ilike.%${searchValue}%,` +
            `cliente.cli_cedula.ilike.%${searchValue}%,` +
            `cliente.cli_telefono.ilike.%${searchValue}%`,
            { foreignTable: 'cliente' }
          );

        // Get matching electrodomesticos
        const { data: matchingElec } = await supabase
          .from('electrodomesticos')
          .select('elec_id')
          .or(`elec_nombre_obj.ilike.%${searchValue}%,modelo.ilike.%${searchValue}%`);

        const repIds = matchingReps?.map(r => r.rep_id) || [];
        const ticketIds = matchingTickets?.map(t => t.tic_id) || [];
        const elecIds = matchingElec?.map(e => e.elec_id) || [];

        // Build main query
        let query = supabase
          .from('reparacion_detalle')
          .select(`
            detalle_id,
            rep_id,
            tic_id,
            elec_id,
            falla_reparada,
            costo_reparacion,
            fecha_reparacion,
            notas_tecnico,
            cantidad_usada,
            creado_por,
            tipo_reparacion_id,
            tipo_reparacion:tipo_reparacion_id(tipo_nombre, tipo_descripcion),
            reparacion:rep_id(
              rep_id,
              rep_fecha_inicio,
              rep_fecha_fin,
              rep_falla_ec,
              cliente:cliente_id(
                cliente_id,
                cli_nombre,
                cli_cedula,
                cli_telefono,
                cli_telefono2
              )
            ),
            ticket:tic_id(
              tic_id,
              cliente:cliente_id(cli_nombre, cli_telefono, cli_cedula)
            ),
            electrodomestico:elec_id(
              elec_nombre_obj,
              modelo,
              elec_ubicacion
            ),
            producto:producto_usado_id(
              producto_nombre,
              precio
            )
          `, { count: 'exact' })
          .order('fecha_reparacion', { ascending: false });

        // Combine all conditions
        const allConditions = [...mainConditions];
        if (repIds.length > 0) {
          allConditions.push(`rep_id.in.(${repIds.join(',')})`);
        }
        if (ticketIds.length > 0) {
          allConditions.push(`tic_id.in.(${ticketIds.join(',')})`);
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
        // No search, get all data
        let query = supabase
          .from('reparacion_detalle')
          .select(`
            detalle_id,
            rep_id,
            tic_id,
            elec_id,
            falla_reparada,
            costo_reparacion,
            fecha_reparacion,
            notas_tecnico,
            cantidad_usada,
            creado_por,
            tipo_reparacion_id,
            tipo_reparacion:tipo_reparacion_id(tipo_nombre, tipo_descripcion),
            reparacion:rep_id(
              rep_id,
              rep_fecha_inicio,
              rep_fecha_fin,
              rep_falla_ec,
              cliente:cliente_id(
                cliente_id,
                cli_nombre,
                cli_cedula,
                cli_telefono,
                cli_telefono2
              )
            ),
            ticket:tic_id(
              tic_id,
              cliente:cliente_id(cli_nombre, cli_telefono, cli_cedula)
            ),
            electrodomestico:elec_id(
              elec_nombre_obj,
              modelo,
              elec_ubicacion
            ),
            producto:producto_usado_id(
              producto_nombre,
              precio
            )
          `, { count: 'exact' })
          .order('fecha_reparacion', { ascending: false });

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


// Hook para estadísticas de reparaciones
export function useReparacionesStats() {
  return useQuery({
    queryKey: ['reparaciones-stats'],
    queryFn: async () => {
      // Total repairs
      const { count: totalCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true });

      // Completed repairs (tipo_reparacion_id = 2)
      const { count: completedCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true })
        .eq('tipo_reparacion_id', 2);

      // Pending repairs (without fecha_reparacion or tipo_reparacion_id = 1)
      const { count: pendingCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true })
        .or('tipo_reparacion_id.eq.1,fecha_reparacion.is.null');

      // Delayed repairs (created more than 7 days ago without completion)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const { count: delayedCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true })
        .lt('created_at', sevenDaysAgo.toISOString())
        .neq('tipo_reparacion_id', 2);

      return {
        totalRepairs: totalCount || 0,
        completedRepairs: completedCount || 0,
        pendingRepairs: pendingCount || 0,
        delayedRepairs: delayedCount || 0,
      };
    },
    staleTime: 1000 * 60 * 10,
  });
}
