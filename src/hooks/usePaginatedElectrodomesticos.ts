import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 12;

export function usePaginatedElectrodomesticos(
  searchTerm: string = '', 
  statusFilter: string = 'all',
  locationFilter: string = 'all',
  dateFilter: string = 'all',
  equipmentIdFilter: string = '',
  sortBy: string = 'nombre',
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['electrodomesticos-paginated', searchTerm, statusFilter, locationFilter, dateFilter, equipmentIdFilter, sortBy, currentPage],
    queryFn: async () => {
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
          cliente:cliente_id(
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono
          )
        `, { count: 'exact' });

      // Apply equipment ID filter (specific search)
      if (equipmentIdFilter && equipmentIdFilter.trim()) {
        const filterId = parseInt(equipmentIdFilter);
        if (!isNaN(filterId)) {
          query = query.eq('elec_id', filterId);
        }
      }
      
      // Apply general search filter with client subquery
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        const numericValue = parseInt(searchValue);
        
        // Build main conditions for equipment fields
        const conditions = [
          `elec_nombre_obj.ilike.%${searchValue}%`,
          `modelo.ilike.%${searchValue}%`,
          `elec_falla.ilike.%${searchValue}%`,
          `elec_ubicacion.ilike.%${searchValue}%`,
          `creado_por.ilike.%${searchValue}%`
        ];
        
        // Add numeric search for IDs if applicable
        if (!isNaN(numericValue)) {
          conditions.push(`elec_id.eq.${numericValue}`);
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
        
        query = query.or(conditions.join(','));
      }

      // Apply status filter
      if (statusFilter === 'with_faults') {
        query = query.not('elec_falla', 'is', null).neq('elec_falla', '');
      } else if (statusFilter === 'working') {
        query = query.or('elec_falla.is.null,elec_falla.eq.');
      }

      // Apply location filter
      if (locationFilter !== 'all') {
        query = query.eq('elec_ubicacion', locationFilter);
      }

      // Apply date filter
      if (dateFilter !== 'all') {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        switch (dateFilter) {
          case 'today':
            query = query.gte('created_at', today.toISOString());
            break;
          case 'week':
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            query = query.gte('created_at', weekAgo.toISOString());
            break;
          case 'month':
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            query = query.gte('created_at', monthAgo.toISOString());
            break;
        }
      }

      // Apply sorting
      switch (sortBy) {
        case 'nombre':
          query = query.order('elec_nombre_obj', { ascending: true });
          break;
        case 'nombre_desc':
          query = query.order('elec_nombre_obj', { ascending: false });
          break;
        case 'fecha_desc':
          query = query.order('created_at', { ascending: false });
          break;
        case 'fecha_asc':
          query = query.order('created_at', { ascending: true });
          break;
        case 'cliente':
          // Client sorting will be handled after data fetch
          query = query.order('elec_nombre_obj', { ascending: true });
          break;
        case 'fallas_primero':
          // This requires custom logic, handle after fetch
          query = query.order('elec_nombre_obj', { ascending: true });
          break;
        default:
          query = query.order('elec_nombre_obj', { ascending: true });
      }

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      // Data is already filtered by server-side queries
      let filteredData = data || [];
      
      // Client-side sort for complex cases
      if (sortBy === 'cliente') {
        filteredData = [...filteredData].sort((a: any, b: any) => 
          (a.cliente?.cli_nombre || '').localeCompare(b.cliente?.cli_nombre || '')
        );
      } else if (sortBy === 'fallas_primero') {
        filteredData = [...filteredData].sort((a: any, b: any) => {
          const aHasFault = a.elec_falla && a.elec_falla.trim() !== '';
          const bHasFault = b.elec_falla && b.elec_falla.trim() !== '';
          if (aHasFault && !bHasFault) return -1;
          if (!aHasFault && bHasFault) return 1;
          return (a.elec_nombre_obj || '').localeCompare(b.elec_nombre_obj || '');
        });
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

export function useElectrodomesticosStats() {
  return useQuery({
    queryKey: ['electrodomesticos-stats'],
    queryFn: async () => {
      const { count: totalCount } = await supabase
        .from('electrodomesticos')
        .select('elec_id', { count: 'exact', head: true });

      const { count: withFaultsCount } = await supabase
        .from('electrodomesticos')
        .select('elec_id', { count: 'exact', head: true })
        .not('elec_falla', 'is', null)
        .neq('elec_falla', '');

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
