import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 36; // 3 páginas de 12 registros

export function useInfiniteClientes(searchTerm: string = '') {
  return useInfiniteQuery({
    queryKey: ['clientes-infinite', searchTerm],
    enabled: true,
    queryFn: async ({ pageParam = 0 }) => {
      let query = supabase
        .from('cliente')
        .select('cliente_id, cli_nombre, cli_cedula, cli_telefono, cli_telefono2, cli_fecha_registro, creado_por', { count: 'exact' })
        .order('cli_nombre');

      // Apply progressive search filter with partial terms
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        
        // Use OR conditions to search across multiple fields with ILIKE for progressive matching
        query = query.or(
          `cli_nombre.ilike.%${searchValue}%,` +
          `cli_cedula::text.ilike.%${searchValue}%,` +
          `cli_telefono.ilike.%${searchValue}%,` +
          `cli_telefono2.ilike.%${searchValue}%`
        );
      }

      // Apply pagination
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


// Hook para estadísticas completas (solo counts)
export function useClientesStats() {
  return useQuery({
    queryKey: ['clientes-stats'],
    queryFn: async () => {
      // Total clients
      const { count: totalCount } = await supabase
        .from('cliente')
        .select('cliente_id', { count: 'exact', head: true });

      // New clients this month
      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const { count: newThisMonth } = await supabase
        .from('cliente')
        .select('cliente_id', { count: 'exact', head: true })
        .gte('cli_fecha_registro', firstDayOfMonth.toISOString());

      // Active clients (with recent tickets)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const { count: activeCount } = await supabase
        .from('ticket')
        .select('cliente_id', { count: 'exact', head: true })
        .gte('tic_fecha', thirtyDaysAgo.toISOString());

      return {
        totalClients: totalCount || 0,
        newClientsThisMonth: newThisMonth || 0,
        activeClients: activeCount || 0,
      };
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}
