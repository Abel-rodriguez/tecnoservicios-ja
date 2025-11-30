import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 36; // 3 páginas de 12 registros

export function useInfiniteElectrodomesticos(searchTerm: string = '') {
  return useInfiniteQuery({
    queryKey: ['electrodomesticos-infinite', searchTerm],
    enabled: true,
    queryFn: async ({ pageParam = 0 }) => {
      const searchValue = searchTerm?.trim() || '';
      
      // Si hay búsqueda, usamos !inner para filtrar por cliente también
      const clienteJoin = searchValue ? '!inner' : '';
      
      let query = supabase
        .from('electrodomesticos')
        .select(`
          elec_id,
          elec_nombre_obj,
          modelo,
          elec_falla,
          elec_ubicacion,
          cliente_id,
          creado_por,
          created_at,
          updated_at,
          cliente:cliente_id${clienteJoin}(
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono
          )
        `, { count: 'exact' })
        .order('elec_nombre_obj');

      // Apply progressive search filter with partial terms
      if (searchValue) {
        // Build main table conditions
        const mainConditions = [
          `elec_nombre_obj.ilike.%${searchValue}%`,
          `modelo.ilike.%${searchValue}%`,
          `elec_ubicacion.ilike.%${searchValue}%`,
          `elec_falla.ilike.%${searchValue}%`,
          `creado_por.ilike.%${searchValue}%`
        ];
        
        // Add numeric search for IDs if applicable
        const numericValue = parseInt(searchValue);
        if (!isNaN(numericValue)) {
          mainConditions.push(`elec_id.eq.${numericValue}`);
          mainConditions.push(`cliente_id.eq.${numericValue}`);
        }
        
        // Apply main conditions
        query = query.or(mainConditions.join(','));
        
        // Add cliente filter conditions
        query = query.or(
          `cli_nombre.ilike.%${searchValue}%,` +
          `cli_cedula.ilike.%${searchValue}%,` +
          `cli_telefono.ilike.%${searchValue}%`,
          { foreignTable: 'cliente' }
        );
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
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    gcTime: 1000 * 60 * 10,
  });
}


// Hook para estadísticas de electrodomésticos
export function useElectrodomesticosStats() {
  return useQuery({
    queryKey: ['electrodomesticos-stats'],
    queryFn: async () => {
      // Total equipment
      const { count: totalCount } = await supabase
        .from('electrodomesticos')
        .select('elec_id', { count: 'exact', head: true });

      // Equipment with faults
      const { count: withFaultsCount } = await supabase
        .from('electrodomesticos')
        .select('elec_id', { count: 'exact', head: true })
        .not('elec_falla', 'is', null)
        .neq('elec_falla', '');

      // Equipment added this month
      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const { count: thisMonthCount } = await supabase
        .from('electrodomesticos')
        .select('elec_id', { count: 'exact', head: true })
        .gte('created_at', firstDayOfMonth.toISOString());

      return {
        totalEquipment: totalCount || 0,
        withFaults: withFaultsCount || 0,
        addedThisMonth: thisMonthCount || 0,
      };
    },
    staleTime: 1000 * 60 * 10,
  });
}
