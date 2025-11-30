import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Hook mejorado para obtener tickets con información de entregas y reparaciones
export function useEnhancedTickets() {
  return useQuery({
    queryKey: ['tickets-enhanced'],
    queryFn: async () => {
      console.log('🎫 Fetching enhanced tickets...');
      
      // Obtener tickets con toda la información relacionada
      const { data: tickets, error: ticketsError } = await supabase
        .from('ticket')
        .select(`
          *,
          cliente!inner (
            cliente_id,
            cli_nombre,
            cli_cedula,
            cli_telefono,
            cli_telefono2
          ),
          reparacion (
            rep_id,
            rep_falla_ec,
            rep_fecha_inicio,
            rep_fecha_fin
          ),
          ticket_electrodomestico (
            elec_id,
            fecha_asociacion,
            electrodomesticos (
              elec_id,
              elec_nombre_obj,
              modelo,
              elec_falla,
              elec_ubicacion
            )
          )
        `)
        .order('tic_fecha', { ascending: false });

      if (ticketsError) {
        console.error('❌ Error fetching tickets:', ticketsError);
        throw ticketsError;
      }

      // Obtener todas las entregas para verificar qué electrodomésticos fueron entregados
      const { data: deliveries, error: deliveriesError } = await supabase
        .from('entregas')
        .select('entrega_id, ticket_id, elec_id, fecha_entrega, monto_pagado, notas');

      if (deliveriesError) {
        console.error('⚠️ Warning fetching deliveries:', deliveriesError);
      }

      // Obtener todas las reparaciones detalladas para verificar qué electrodomésticos tienen reparación
      const { data: repairDetails, error: repairDetailsError } = await supabase
        .from('reparacion_detalle')
        .select('detalle_id, tic_id, elec_id, tipo_reparacion_id, costo_reparacion, falla_reparada, fecha_reparacion');

      if (repairDetailsError) {
        console.error('⚠️ Warning fetching repair details:', repairDetailsError);
      }

      // Transformar datos para incluir información de entregas y reparaciones
      const enhancedTickets = tickets?.map(ticket => {
        const electrodomesticos = ticket.ticket_electrodomestico?.map(te => te.electrodomesticos) || [];
        
        // Verificar entregas para este ticket
        const ticketDeliveries = deliveries?.filter(d => d.ticket_id === ticket.tic_id) || [];
        const deliveredElecIds = ticketDeliveries.map(d => d.elec_id);
        
        // Verificar reparaciones para electrodomésticos de este ticket
        const ticketRepairs = repairDetails?.filter(rd => rd.tic_id === ticket.tic_id) || [];
        const repairedElecIds = ticketRepairs.map(rd => rd.elec_id);
        
        // Calcular estadísticas de entrega
        const totalElectrodomesticos = electrodomesticos.length;
        const deliveredCount = electrodomesticos.filter(e => deliveredElecIds.includes(e.elec_id)).length;
        
        let deliveryStatus = 'notDelivered';
        if (deliveredCount === totalElectrodomesticos && totalElectrodomesticos > 0) {
          deliveryStatus = 'fullyDelivered';
        } else if (deliveredCount > 0) {
          deliveryStatus = 'partiallyDelivered';
        }
        
        // Calcular estadísticas de reparación
        const repairedCount = electrodomesticos.filter(e => repairedElecIds.includes(e.elec_id)).length;
        
        // Enriquecer electrodomésticos con información de entrega y reparación
        const enrichedElectrodomesticos = electrodomesticos.map(elec => {
          const delivery = ticketDeliveries.find(d => d.elec_id === elec.elec_id);
          const repair = ticketRepairs.find(rd => rd.elec_id === elec.elec_id);
          
          return {
            ...elec,
            isDelivered: !!delivery,
            deliveryDate: delivery?.fecha_entrega,
            hasRepair: !!repair,
            repairDetails: repair,
          };
        });
        
        return {
          ...ticket,
          electrodomesticos: enrichedElectrodomesticos,
          deliveryStatus,
          deliveredCount,
          totalElectrodomesticos,
          repairedCount,
          deliveries: ticketDeliveries,
          repairs: ticketRepairs,
        };
      }) || [];

      console.log('✅ Enhanced tickets loaded:', enhancedTickets.length);
      return enhancedTickets;
    },
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
}
