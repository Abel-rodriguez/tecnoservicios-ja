import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const PAGE_SIZE = 15;

interface AuditoriaFilters {
  tabla?: string;
  accion?: string;
  usuarioId?: number;
  fechaDesde?: string;
  fechaHasta?: string;
}

export function usePaginatedAuditoria(
  filters: AuditoriaFilters = {},
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['auditoria-paginated', filters, currentPage],
    queryFn: async () => {
      console.log("Fetching paginated auditoría:", { filters, currentPage });
      
      let query = supabase
        .from('auditoria')
        .select('*', { count: 'exact' })
        .order('fecha_accion', { ascending: false });

      // Apply filters
      if (filters.tabla) {
        query = query.eq('tabla_afectada', filters.tabla);
      }
      
      if (filters.accion) {
        query = query.eq('accion', filters.accion);
      }
      
      if (filters.usuarioId) {
        query = query.eq('usuario_id', filters.usuarioId);
      }
      
      if (filters.fechaDesde) {
        query = query.gte('fecha_accion', filters.fechaDesde);
      }
      
      if (filters.fechaHasta) {
        query = query.lte('fecha_accion', filters.fechaHasta);
      }

      // Pagination
      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;
      
      if (error) {
        console.error("Error fetching auditoría:", error);
        throw error;
      }

      // Enrich with user information
      if (data && data.length > 0) {
        const usuarioIds = [...new Set(data.map(d => d.usuario_id).filter(Boolean))];
        
        if (usuarioIds.length > 0) {
          const { data: usuarios } = await supabase
            .from('usuarios')
            .select('usuario_id, username, nombre, apellido, email')
            .in('usuario_id', usuarioIds);

          const enrichedData = data.map(item => ({
            ...item,
            usuario: usuarios?.find(u => u.usuario_id === item.usuario_id) || null
          }));

          return {
            data: enrichedData,
            count: count || 0,
            totalPages: Math.ceil((count || 0) / PAGE_SIZE),
          };
        }
      }
      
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

export function useAuditoriaTables() {
  return useQuery({
    queryKey: ['auditoria_tables'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('auditoria')
        .select('tabla_afectada')
        .order('tabla_afectada');

      if (error) {
        console.error("Error fetching tables:", error);
        throw error;
      }

      const uniqueTables = [...new Set(data?.map(d => d.tabla_afectada) || [])];
      return uniqueTables;
    },
    staleTime: 1000 * 60 * 10,
  });
}

export function useAuditoriaUsuarios() {
  return useQuery({
    queryKey: ['auditoria_usuarios'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('usuarios')
        .select('usuario_id, username, nombre, apellido')
        .order('username');

      if (error) {
        console.error("Error fetching users:", error);
        throw error;
      }

      return data || [];
    },
    staleTime: 1000 * 60 * 10,
  });
}

export function useAuditoriaStats() {
  return useQuery({
    queryKey: ['auditoria_stats'],
    queryFn: async () => {
      const { count: totalCount } = await supabase
        .from('auditoria')
        .select('auditoria_id', { count: 'exact', head: true });

      const { count: insertCount } = await supabase
        .from('auditoria')
        .select('auditoria_id', { count: 'exact', head: true })
        .eq('accion', 'INSERT');

      const { count: updateCount } = await supabase
        .from('auditoria')
        .select('auditoria_id', { count: 'exact', head: true })
        .eq('accion', 'UPDATE');

      const { count: deleteCount } = await supabase
        .from('auditoria')
        .select('auditoria_id', { count: 'exact', head: true })
        .eq('accion', 'DELETE');

      // Get count for today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const { count: todayCount } = await supabase
        .from('auditoria')
        .select('auditoria_id', { count: 'exact', head: true })
        .gte('fecha_accion', today.toISOString());

      return {
        total: totalCount || 0,
        inserts: insertCount || 0,
        updates: updateCount || 0,
        deletes: deleteCount || 0,
        today: todayCount || 0,
      };
    },
    staleTime: 1000 * 60 * 5,
  });
}
