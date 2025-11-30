
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useMemo } from "react";

// Cache times más conservadores
const CACHE_TIMES = {
  SHORT: 15 * 1000,     // 15 seconds (reducido)
  MEDIUM: 60 * 1000,    // 1 minute (reducido)
  LONG: 2 * 60 * 1000   // 2 minutes (reducido)
};

// Hook ultra-optimizado para clientes - solo campos esenciales
export function useOptimizedClientes() {
  return useQuery({
    queryKey: ['clientes-optimized'],
    queryFn: async () => {
      console.log('🔍 Fetching clientes...');
      
      const { data, error, count } = await supabase
        .from('cliente')
        .select('cliente_id, cli_nombre, cli_cedula, cli_telefono', { count: 'exact' })
        .order('cli_nombre');
        
      if (error) {
        console.error('❌ Error fetching clientes:', error);
        throw error;
      }
      
      console.log('✅ Clientes fetched:', count || data?.length || 0);
      return data || [];
    },
    staleTime: 1000 * 60 * 10, // 10 min cache
    gcTime: 1000 * 60 * 30,
    retry: 1,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

// Hook ultra-optimizado para reparaciones
export function useOptimizedReparaciones() {
  return useQuery({
    queryKey: ['reparaciones-optimized'],
    queryFn: async () => {
      console.log('🔧 Fetching reparaciones...');
      
      const { data, error, count } = await supabase
        .from('vista_reparaciones_completas')
        .select('rep_id, cli_nombre, elec_nombre_obj, rep_fecha_inicio, rep_fecha_fin, estado_actual', { count: 'exact' })
        .order('rep_fecha_inicio', { ascending: false })
        .limit(100); // Traer solo las 100 más recientes inicialmente
      
      if (error) {
        console.error('❌ Error fetching reparaciones:', error);
        throw error;
      }
      
      console.log('✅ Reparaciones fetched:', count || data?.length || 0);
      return data || [];
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 1,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

// Hook ultra-optimizado para tickets
export function useOptimizedTickets() {
  return useQuery({
    queryKey: ['tickets-optimized'],
    queryFn: async () => {
      console.log('🎫 Fetching tickets...');
      
      const { data, error, count } = await supabase
        .from('ticket')
        .select(`
          tic_id,
          tic_fecha,
          cliente:cliente_id (cli_nombre),
          electrodomestico:elec_id (elec_nombre_obj)
        `, { count: 'exact' })
        .order('tic_fecha', { ascending: false })
        .limit(100); // Solo los 100 más recientes

      if (error) {
        console.error('❌ Error fetching tickets:', error);
        throw error;
      }
      
      console.log('✅ Tickets fetched:', count || data?.length || 0);
      return data || [];
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 1,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

// Hook mejorado para estadísticas del dashboard con mejor manejo de errores
export function useOptimizedDashboardStats() {
  const { data: reparaciones = [], isLoading: loadingRep, error: repError, isError: isRepError } = useOptimizedReparaciones();
  const { data: clientes = [], isLoading: loadingCli, error: cliError, isError: isCliError } = useOptimizedClientes();

  return useMemo(() => {
    const stats = {
      pendientes: 0,
      completadas: 0,
      clientes: 0,
      retrasadas: 0,
      isLoading: loadingRep || loadingCli,
      hasError: isRepError || isCliError,
      errors: {
        reparaciones: repError,
        clientes: cliError
      }
    };

    // Solo calcular si tenemos datos válidos
    if (reparaciones && reparaciones.length > 0 && !isRepError) {
      stats.completadas = reparaciones.filter(rep => rep.rep_fecha_fin).length;
      stats.pendientes = reparaciones.filter(rep => !rep.rep_fecha_fin).length;
      
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      stats.retrasadas = reparaciones.filter(rep => 
        !rep.rep_fecha_fin && 
        new Date(rep.rep_fecha_inicio) < sevenDaysAgo
      ).length;
    }

    if (clientes && clientes.length > 0 && !isCliError) {
      stats.clientes = clientes.length;
    }

    return stats;
  }, [reparaciones, clientes, loadingRep, loadingCli, isRepError, isCliError, repError, cliError]);
}

// Hook mejorado para invalidar queries
export function useInvalidateRelatedQueries() {
  const queryClient = useQueryClient();
  
  return useMemo(() => ({
    invalidateAll: () => {
      console.log('🔄 Invalidating all queries...');
      queryClient.invalidateQueries({ queryKey: ['clientes-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones-optimized'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-optimized'] });
    },
    invalidateClientes: () => {
      console.log('🔄 Invalidating clientes...');
      queryClient.invalidateQueries({ queryKey: ['clientes-optimized'] });
    },
    invalidateReparaciones: () => {
      console.log('🔄 Invalidating reparaciones...');
      queryClient.invalidateQueries({ queryKey: ['reparaciones-optimized'] });
    },
    invalidateTickets: () => {
      console.log('🔄 Invalidating tickets...');
      queryClient.invalidateQueries({ queryKey: ['tickets-optimized'] });
    },
    clearCache: () => {
      console.log('🧹 Clearing all cache...');
      queryClient.clear();
    }
  }), [queryClient]);
}
