import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook para obtener reparaciones detalle con toda la información relacionada
export function useReparacionesDetalle() {
  return useQuery({
    queryKey: ['reparaciones_detalle'],
    queryFn: async () => {
      console.log("Fetching reparaciones detalle...");
      
      const { data, error } = await supabase
        .from('reparacion_detalle')
        .select(`
          *,
          creado_por,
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
              creado_por
            )
          ),
          ticket:tic_id!inner (
            tic_id,
            tic_fecha,
            tic_note,
            creado_por
          ),
          electrodomestico:elec_id!inner (
            elec_id,
            elec_nombre_obj,
            elec_falla,
            elec_ubicacion,
            creado_por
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
      
      if (error) {
        console.error("Error al obtener reparaciones detalle:", error);
        toast.error(`Error al cargar reparaciones: ${error.message}`);
        throw error;
      }
      
      console.log("Reparaciones detalle obtenidas:", data);
      return data || [];
    }
  });
}

// Hook para obtener información completa de un ticket
export function useTicketCompleto(ticketId?: number) {
  return useQuery({
    queryKey: ['ticket_completo', ticketId],
    queryFn: async () => {
      if (!ticketId) return null;
      
      console.log("Fetching ticket completo:", ticketId);
      
      const { data, error } = await supabase
        .from('ticket')
        .select(`
          *,
          cliente:cliente_id!inner (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2
          ),
          electrodomesticos:elec_id!inner (
            elec_id,
            elec_nombre_obj,
            elec_falla,
            elec_ubicacion
          ),
          reparacion:rep_id!inner (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          )
        `)
        .eq('tic_id', ticketId)
        .single();
      
      if (error) {
        console.error("Error al obtener ticket completo:", error);
        throw error;
      }
      
      console.log("Ticket completo obtenido:", data);
      return data;
    },
    enabled: !!ticketId
  });
}

// Hook para obtener electrodomésticos de un ticket específico
export function useElectrodomesticosByTicket(ticketId?: number) {
  return useQuery({
    queryKey: ['electrodomesticos_ticket', ticketId],
    queryFn: async () => {
      if (!ticketId) return [];
      
      console.log("Fetching electrodomésticos por ticket:", ticketId);
      
      // Primero obtenemos el ticket para saber el cliente
      const { data: ticketData, error: ticketError } = await supabase
        .from('ticket')
        .select('cliente_id, elec_id')
        .eq('tic_id', ticketId)
        .single();
      
      if (ticketError) {
        console.error("Error al obtener ticket:", ticketError);
        throw ticketError;
      }
      
      // Luego obtenemos todos los electrodomésticos del cliente
      const { data, error } = await supabase
        .from('electrodomesticos')
        .select('*')
        .eq('cliente_id', ticketData.cliente_id);
      
      if (error) {
        console.error("Error al obtener electrodomésticos del ticket:", error);
        throw error;
      }
      
      console.log("Electrodomésticos del ticket obtenidos:", data);
      return data || [];
    },
    enabled: !!ticketId
  });
}

// Hook para obtener el estado actual de una reparación
export function useEstadoReparacion(repId?: number) {
  return useQuery({
    queryKey: ['estado_reparacion', repId],
    queryFn: async () => {
      if (!repId) return null;
      
      const { data, error } = await supabase
        .from('reparacion_estado')
        .select(`
          *,
          estado:est_rep_id!inner (
            est_rep_id,
            est_rep_estado
          )
        `)
        .eq('rep_id', repId)
        .order('fecha_cambio', { ascending: false })
        .limit(1)
        .single();
      
      if (error && error.code !== 'PGRST116') {
        console.error("Error al obtener estado de reparación:", error);
        throw error;
      }
      
      return data;
    },
    enabled: !!repId
  });
}
