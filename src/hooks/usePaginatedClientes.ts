import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 12;

export function usePaginatedClientes(
  searchTerm: string = '', 
  sortBy: string = 'nombre',
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['clientes-paginated', searchTerm, sortBy, currentPage],
    queryFn: async () => {
      let query = supabase
        .from('cliente')
        .select('cliente_id, cli_nombre, cli_cedula, cli_telefono, cli_telefono2, cli_fecha_registro, creado_por', { count: 'exact' });

      // Apply progressive search filter with partial terms
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        const numericValue = parseInt(searchValue);
        
        // Build search conditions
        const conditions = [
          `cli_nombre.ilike.%${searchValue}%`,
          `cli_telefono.ilike.%${searchValue}%`
        ];
        
        // Add optional phone 2
        if (searchValue) {
          conditions.push(`cli_telefono2.ilike.%${searchValue}%`);
        }
        
        // Add numeric search for cedula and cliente_id if applicable
        if (!isNaN(numericValue)) {
          conditions.push(`cli_cedula.eq.${numericValue}`);
          conditions.push(`cliente_id.eq.${numericValue}`);
        }
        
        // Use OR conditions to search across multiple fields
        query = query.or(conditions.join(','));
      }

      // Apply sorting
      switch (sortBy) {
        case 'nombre':
          query = query.order('cli_nombre', { ascending: true });
          break;
        case 'nombre_desc':
          query = query.order('cli_nombre', { ascending: false });
          break;
        case 'fecha_desc':
          query = query.order('cli_fecha_registro', { ascending: false });
          break;
        case 'fecha_asc':
          query = query.order('cli_fecha_registro', { ascending: true });
          break;
        case 'cedula':
          query = query.order('cli_cedula', { ascending: true });
          break;
        default:
          query = query.order('cli_nombre', { ascending: true });
      }

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      return {
        data: data || [],
        count: count || 0,
        totalPages: Math.ceil((count || 0) / PAGE_SIZE),
      };
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
}

export function useClientesStats() {
  return useQuery({
    queryKey: ['clientes-stats'],
    queryFn: async () => {
      const { count: totalCount } = await supabase
        .from('cliente')
        .select('cliente_id', { count: 'exact', head: true });

      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const { count: newThisMonth } = await supabase
        .from('cliente')
        .select('cliente_id', { count: 'exact', head: true })
        .gte('cli_fecha_registro', firstDayOfMonth.toISOString());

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
    staleTime: 1000 * 60 * 10,
  });
}
