
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getCurrentUserName } from '@/utils/userUtils';

// Hook para obtener todos los tickets con electrodomésticos asociados
export function useTicketsSupabase() {
  return useQuery({
    queryKey: ['tickets-supabase'],
    queryFn: async () => {
      console.log('🎫 Fetching tickets from Supabase...');
      
      const { data: tickets, error } = await supabase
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
          ),
          repairs:reparacion_detalle (
            detalle_id,
            rep_id,
            elec_id,
            fecha_reparacion,
            falla_reparada,
            costo_reparacion
          )
        `)
        .order('tic_fecha', { ascending: false });

      if (error) {
        console.error('❌ Error fetching tickets:', error);
        throw error;
      }

      // Transformar datos para incluir electrodomésticos directamente
      const transformedTickets = tickets?.map(ticket => ({
        ...ticket,
        electrodomesticos: ticket.ticket_electrodomestico?.map(te => te.electrodomesticos) || []
      })) || [];

      console.log('✅ Tickets loaded from Supabase:', transformedTickets.length);
      return transformedTickets;
    },
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
}

// Hook para obtener detalles completos de un ticket
export function useTicketDetailsSupabase(ticketId?: number) {
  return useQuery({
    queryKey: ['ticket-details-supabase', ticketId],
    queryFn: async () => {
      if (!ticketId) return null;
      
      console.log('🔍 Fetching ticket details for ID:', ticketId);
      
      const { data: ticket, error } = await supabase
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
        .eq('tic_id', ticketId)
        .single();

      if (error) {
        console.error('❌ Error fetching ticket details:', error);
        throw error;
      }

      // Obtener todos los electrodomésticos del cliente para el manager
      let allElectrodomesticos = [];
      if (ticket?.cliente?.cliente_id) {
        const { data: elecData, error: allElecError } = await supabase
          .from('electrodomesticos')
          .select('*')
          .eq('cliente_id', ticket.cliente.cliente_id);

        if (allElecError) {
          console.warn('⚠️ Error fetching client appliances:', allElecError);
        } else {
          allElectrodomesticos = elecData || [];
        }
      }

      const result = {
        ticket: {
          ...ticket,
          electrodomesticos: ticket.ticket_electrodomestico?.map(te => te.electrodomesticos) || []
        },
        cliente: ticket?.cliente || null,
        reparacion: ticket?.reparacion || null,
        electrodomesticos: allElectrodomesticos
      };

      console.log('✅ Ticket details loaded from Supabase');
      return result;
    },
    enabled: !!ticketId,
    staleTime: 30 * 1000,
    gcTime: 2 * 60 * 1000,
  });
}

// Hook para crear ticket con múltiples electrodomésticos
export function useCreateTicketSupabase() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (ticketData: {
      cliente_id: number;
      rep_id: number;
      tic_note?: string;
      electrodomestico_ids: number[];
    }) => {
      console.log('🎫 Creating ticket with multiple appliances:', ticketData);
      
      const createdBy = await getCurrentUserName();
      
      // Crear el ticket
      const { data: ticket, error: ticketError } = await supabase
        .from('ticket')
        .insert({
          cliente_id: ticketData.cliente_id,
          rep_id: ticketData.rep_id,
          tic_note: ticketData.tic_note,
          elec_id: ticketData.electrodomestico_ids[0] || null,
          creado_por: createdBy
        })
        .select()
        .single();

      if (ticketError) {
        console.error('❌ Error creating ticket:', ticketError);
        throw ticketError;
      }

      // Asociar electrodomésticos al ticket
      if (ticketData.electrodomestico_ids.length > 0) {
        const associations = ticketData.electrodomestico_ids.map(elec_id => ({
          ticket_id: ticket.tic_id,
          elec_id: elec_id
        }));

        const { error: assocError } = await supabase
          .from('ticket_electrodomestico')
          .insert(associations);

        if (assocError) {
          console.error('❌ Error creating ticket associations:', assocError);
          // Eliminar ticket si falló la asociación
          await supabase.from('ticket').delete().eq('tic_id', ticket.tic_id);
          throw assocError;
        }
      }

      console.log('✅ Ticket created successfully with associations');
      return ticket;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      toast.success("Ticket creado exitosamente");
    },
    onError: (error) => {
      console.error('❌ Error in ticket creation:', error);
      toast.error("Error al crear el ticket");
    }
  });
}

// Hook para agregar electrodoméstico a ticket
export function useAddElectrodomesticoToTicketSupabase() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ticketId, elecId }: { ticketId: number; elecId: number }) => {
      console.log('➕ Adding appliance to ticket:', { ticketId, elecId });
      
      const { error } = await supabase
        .from('ticket_electrodomestico')
        .insert({
          ticket_id: ticketId,
          elec_id: elecId
        });

      if (error) {
        console.error('❌ Error adding appliance to ticket:', error);
        throw error;
      }

      console.log('✅ Appliance added to ticket successfully');
      return { ticketId, elecId };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['ticket-details-supabase', variables.ticketId] });
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      toast.success("Electrodoméstico agregado al ticket");
    },
    onError: (error) => {
      console.error('❌ Error adding appliance:', error);
      toast.error("Error al agregar electrodoméstico");
    }
  });
}

// Hook para remover electrodoméstico de ticket
export function useRemoveElectrodomesticoFromTicketSupabase() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ticketId, elecId }: { ticketId: number; elecId: number }) => {
      console.log('➖ Removing appliance from ticket:', { ticketId, elecId });
      
      const { error } = await supabase
        .from('ticket_electrodomestico')
        .delete()
        .eq('ticket_id', ticketId)
        .eq('elec_id', elecId);

      if (error) {
        console.error('❌ Error removing appliance from ticket:', error);
        throw error;
      }

      console.log('✅ Appliance removed from ticket successfully');
      return { ticketId, elecId };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['ticket-details-supabase', variables.ticketId] });
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      toast.success("Electrodoméstico removido del ticket");
    },
    onError: (error) => {
      console.error('❌ Error removing appliance:', error);
      toast.error("Error al remover electrodoméstico");
    }
  });
}

// Hook para eliminar ticket (con cascada de electrodomésticos pero sin eliminar cliente)
export function useDeleteTicketSupabase() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (ticketId: number) => {
      console.log('🗑️ Deleting ticket with cascade (electrodomésticos will be deleted, client will remain):', ticketId);
      
      // Usar la función de base de datos para eliminar con cascada
      const { error } = await supabase.rpc('delete_ticket_cascade', {
        ticket_id_param: ticketId
      });

      if (error) {
        console.error('❌ Error deleting ticket:', error);
        throw error;
      }

      console.log('✅ Ticket and associated appliances deleted successfully (client remains)');
      return ticketId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones'] });
      queryClient.invalidateQueries({ queryKey: ['entregas'] });
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      toast.success("Ticket y electrodomésticos asociados eliminados (cliente conservado)");
    },
    onError: (error) => {
      console.error('❌ Error deleting ticket:', error);
      toast.error("Error al eliminar ticket");
    }
  });
}
