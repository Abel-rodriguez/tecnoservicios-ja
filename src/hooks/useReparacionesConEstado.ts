import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useEffect } from "react";

// Hook mejorado que incluye el estado actual de cada reparación y búsqueda por parámetros
export function useReparacionesConEstado(searchTerm?: string) {
  const queryClient = useQueryClient();

  // Configurar suscripción en tiempo real
  useEffect(() => {
    const channel = supabase
      .channel('reparaciones-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'reparacion_detalle'
        },
        () => {
          console.log('Cambio detectado en reparaciones, refrescando...');
          queryClient.invalidateQueries({ queryKey: ['reparaciones_con_estado'] });
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'reparacion_estado'
        },
        () => {
          console.log('Cambio detectado en estados de reparación, refrescando...');
          queryClient.invalidateQueries({ queryKey: ['reparaciones_con_estado'] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['reparaciones_con_estado', searchTerm],
    queryFn: async () => {
      console.log("Fetching reparaciones con estado optimizado...", { searchTerm });
      
      // Primero obtenemos todas las reparaciones detalle
      let query = supabase
        .from('reparacion_detalle')
        .select(`
          *,
          reparacion:rep_id!inner (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin,
            cliente:cliente_id!inner (
              cliente_id,
              cli_nombre,
              cli_cedula,
              cli_telefono,
              cli_telefono2
            )
          ),
          ticket:tic_id!inner (
            tic_id,
            tic_fecha,
            tic_note
          ),
          electrodomestico:elec_id!inner (
            elec_id,
            elec_nombre_obj,
            elec_falla,
            elec_ubicacion,
            modelo
          ),
          tipo_reparacion:tipo_reparacion_id!inner (
            tipo_id,
            tipo_nombre,
            tipo_descripcion
          ),
          producto_usado:producto_usado_id (
            producto_id,
            producto_nombre,
            precio
          )
        `)
        .order('fecha_reparacion', { ascending: false });
      // Traer todos los datos, sin límite
      
      const { data: reparaciones, error: repError } = await query;
      
      if (repError) {
        console.error("Error al obtener reparaciones:", repError);
        toast.error(`Error al cargar reparaciones: ${repError.message}`);
        throw repError;
      }

      if (!reparaciones || reparaciones.length === 0) {
        console.log("No hay reparaciones disponibles");
        return [];
      }
      
      // Obtenemos todos los rep_ids únicos
      const repIds = [...new Set(reparaciones.map(r => r.reparacion?.rep_id).filter(Boolean))];
      
      if (repIds.length === 0) {
        console.log("No hay rep_ids válidos");
        return reparaciones.map(r => ({ ...r, estado_actual: null }));
      }

      // Obtenemos los estados actuales en una sola consulta
      const { data: estados, error: estadoError } = await supabase
        .from('reparacion_estado')
        .select(`
          rep_id,
          fecha_cambio,
          estado:est_rep_id!inner (
            est_rep_id,
            est_rep_estado
          )
        `)
        .in('rep_id', repIds)
        .order('fecha_cambio', { ascending: false });
      
      if (estadoError) {
        console.error("Error al obtener estados:", estadoError);
        // No lanzamos error, solo continuamos sin estados
      }
      
      // Creamos un mapa de rep_id -> estado más reciente
      const estadosPorRepId = new Map();
      if (estados) {
        estados.forEach(estado => {
          if (!estadosPorRepId.has(estado.rep_id)) {
            estadosPorRepId.set(estado.rep_id, estado.estado);
          }
        });
      }
      
      // Combinamos reparaciones con sus estados
      let reparacionesConEstado = reparaciones.map(reparacion => ({
        ...reparacion,
        estado_actual: estadosPorRepId.get(reparacion.reparacion?.rep_id) || null
      }));

      // Si hay término de búsqueda, filtrar en el cliente
      if (searchTerm && searchTerm.trim() !== '') {
        const terms = searchTerm.toLowerCase().split(' ').filter(t => t.length > 0);
        
        reparacionesConEstado = reparacionesConEstado.filter((reparacion: any) => {
          const searchableText = [
            reparacion.tic_id?.toString(),
            reparacion.detalle_id?.toString(),
            reparacion.reparacion?.cliente?.cli_nombre,
            reparacion.reparacion?.cliente?.cli_cedula?.toString(),
            reparacion.reparacion?.cliente?.cli_telefono,
            reparacion.electrodomestico?.elec_nombre_obj,
            reparacion.electrodomestico?.modelo,
            reparacion.electrodomestico?.elec_ubicacion,
            reparacion.falla_reparada,
            reparacion.tipo_reparacion?.tipo_nombre,
            reparacion.producto_usado?.producto_nombre,
            reparacion.estado_actual?.est_rep_estado,
            reparacion.notas_tecnico
          ].filter(Boolean).join(' ').toLowerCase();

          // Todos los términos deben estar presentes
          return terms.every(term => searchableText.includes(term));
        });
      }
      
      console.log("Reparaciones con estado obtenidas:", reparacionesConEstado.length);
      return reparacionesConEstado;
    },
    staleTime: 30000, // Cache por 30 segundos
    refetchOnWindowFocus: true,
  });
}