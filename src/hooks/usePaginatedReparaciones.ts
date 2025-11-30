import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 12;

export function usePaginatedReparaciones(
  searchTerm: string = '', 
  filterStatus: string = 'all',
  sortBy: string = 'fecha_desc',
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['reparaciones-paginated', searchTerm, filterStatus, sortBy, currentPage],
    queryFn: async () => {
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
            cliente_id,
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
            creado_por,
            cliente:cliente_id(
              cliente_id,
              cli_nombre, 
              cli_telefono,
              cli_telefono2, 
              cli_cedula
            )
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
        `, { count: 'exact' });

      // Apply search filter with client and equipment subqueries
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        const numericValue = parseInt(searchValue);
        
        // Build main conditions
        const conditions = [
          `falla_reparada.ilike.%${searchValue}%`,
          `creado_por.ilike.%${searchValue}%`,
          `notas_tecnico.ilike.%${searchValue}%`
        ];
        
        // Add numeric searches if applicable
        if (!isNaN(numericValue)) {
          conditions.push(`detalle_id.eq.${numericValue}`);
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
        
        // Get reparaciones for matching clients
        if (clienteIds.length > 0) {
          const { data: matchingReps } = await supabase
            .from('reparacion')
            .select('rep_id')
            .in('cliente_id', clienteIds);
          
          const repIds = matchingReps?.map(r => r.rep_id) || [];
          if (repIds.length > 0) {
            conditions.push(`rep_id.in.(${repIds.join(',')})`);
          }
        }
        
        // Search for matching electrodomesticos
        const { data: matchingElec } = await supabase
          .from('electrodomesticos')
          .select('elec_id')
          .or(`elec_nombre_obj.ilike.%${searchValue}%,modelo.ilike.%${searchValue}%`);
        
        const elecIds = matchingElec?.map(e => e.elec_id) || [];
        if (elecIds.length > 0) {
          conditions.push(`elec_id.in.(${elecIds.join(',')})`);
        }
        
        query = query.or(conditions.join(','));
      }

      // Apply status filter
      if (filterStatus === 'completed') {
        query = query.eq('tipo_reparacion_id', 2);
      } else if (filterStatus === 'budget') {
        query = query.eq('tipo_reparacion_id', 1);
      }

      // Apply sorting
      switch (sortBy) {
        case 'fecha_asc':
          query = query.order('fecha_reparacion', { ascending: true });
          break;
        case 'fecha_desc':
          query = query.order('fecha_reparacion', { ascending: false });
          break;
        case 'costo_desc':
          query = query.order('costo_reparacion', { ascending: false });
          break;
        case 'costo_asc':
          query = query.order('costo_reparacion', { ascending: true });
          break;
        case 'ticket':
          query = query.order('tic_id', { ascending: false });
          break;
        case 'cliente':
          // Client sorting will be handled after data fetch due to join complexity
          query = query.order('fecha_reparacion', { ascending: false });
          break;
        default:
          query = query.order('fecha_reparacion', { ascending: false });
      }

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      // Data is already filtered by server-side queries
      let filteredData = data || [];
      
      // Client-side sort by cliente name if needed (can't sort joins in Supabase easily)
      if (sortBy === 'cliente') {
        filteredData = [...filteredData].sort((a: any, b: any) => 
          (a.reparacion?.cliente?.cli_nombre || '').localeCompare(b.reparacion?.cliente?.cli_nombre || '')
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

export function useReparacionesStats() {
  return useQuery({
    queryKey: ['reparaciones-stats'],
    queryFn: async () => {
      const { count: totalCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true });

      const { count: completedCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true })
        .eq('tipo_reparacion_id', 2);

      const { count: pendingCount } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id', { count: 'exact', head: true })
        .or('tipo_reparacion_id.eq.1,fecha_reparacion.is.null');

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
