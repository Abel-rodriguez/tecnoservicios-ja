import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook para obtener entregas individuales con búsqueda optimizada
export function useEntregasIndividuales(searchTerm?: string) {
  return useQuery({
    queryKey: ['entregas-individuales', searchTerm],
    queryFn: async () => {
      console.log('📦 Fetching individual deliveries...', { searchTerm });
      
      const { data, error, count } = await supabase
        .from('entregas')
        .select(`
          entrega_id,
          fecha_entrega,
          monto_pagado,
          ticket:ticket_id (
            tic_id,
            cliente:cliente_id (cli_nombre, cli_telefono)
          ),
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj,
            modelo
          )
        `, { count: 'exact' })
        .order('fecha_entrega', { ascending: false })
        .limit(100);

      if (error) {
        console.error('❌ Error fetching individual deliveries:', error);
        toast.error(`Error al cargar entregas: ${error.message}`);
        throw error;
      }

      // Si hay término de búsqueda, filtrar en el cliente
      let filteredData = data || [];
      
      if (searchTerm && searchTerm.trim() !== '') {
        const terms = searchTerm.toLowerCase().split(' ').filter(t => t.length > 0);
        
        filteredData = filteredData.filter((entrega: any) => {
          const searchableText = [
            entrega.ticket?.cliente?.cli_nombre,
            entrega.ticket?.cliente?.cli_cedula?.toString(),
            entrega.ticket?.cliente?.cli_telefono,
            entrega.ticket?.tic_id?.toString(),
            entrega.electrodomestico?.elec_nombre_obj,
            entrega.electrodomestico?.modelo,
            entrega.electrodomestico?.elec_ubicacion,
            entrega.notas
          ].filter(Boolean).join(' ').toLowerCase();

          // Todos los términos deben estar presentes
          return terms.every(term => searchableText.includes(term));
        });
      }

      console.log('✅ Individual deliveries loaded:', count || filteredData.length);
      return filteredData;
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

// Hook para obtener electrodomésticos de un ticket específico
export function useTicketElectrodomesticos(ticketId?: number) {
  return useQuery({
    queryKey: ['ticket-electrodomesticos', ticketId],
    queryFn: async () => {
      if (!ticketId) return [];
      
      console.log('🔍 Fetching appliances for ticket:', ticketId);
      
      const { data, error } = await supabase
        .from('ticket_electrodomestico')
        .select(`
          elec_id,
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj,
            modelo,
            elec_ubicacion,
            elec_falla
          )
        `)
        .eq('ticket_id', ticketId);

      if (error) {
        console.error('❌ Error fetching ticket appliances:', error);
        throw error;
      }

      console.log('✅ Ticket appliances loaded:', data?.length || 0);
      return data || [];
    },
    enabled: !!ticketId,
    staleTime: 2 * 60 * 1000,
  });
}

// Hook para verificar entregas existentes de un ticket
export function useEntregasExistentes(ticketId?: number) {
  return useQuery({
    queryKey: ['entregas-existentes', ticketId],
    queryFn: async () => {
      if (!ticketId) return [];
      
      const { data, error } = await supabase
        .from('entregas')
        .select('elec_id')
        .eq('ticket_id', ticketId);

      if (error) {
        console.error('❌ Error fetching existing deliveries:', error);
        throw error;
      }

      return data?.map(item => item.elec_id) || [];
    },
    enabled: !!ticketId,
    staleTime: 1 * 60 * 1000,
  });
}

// Hook para crear entregas individuales
export function useCreateEntregasIndividuales() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (entregasData: {
      ticketId: number;
      electrodomesticos: Array<{
        elec_id: number;
        monto_pagado: number;
        notas?: string;
        recibido_por?: string;
        fecha_vencimiento_garantia?: string | null;
      }>;
    }) => {
      console.log('📦 Creating individual deliveries:', entregasData);
      
      const entregas = entregasData.electrodomesticos.map(elec => {
        // Si no hay fecha de garantía, usar una fecha por defecto (30 días desde hoy)
        const fechaGarantia = elec.fecha_vencimiento_garantia 
          ? elec.fecha_vencimiento_garantia 
          : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
        
        return {
          ticket_id: entregasData.ticketId,
          elec_id: elec.elec_id,
          monto_pagado: elec.monto_pagado,
          notas: elec.notas,
          recibido_por: elec.recibido_por,
          fecha_vencimiento_garantia: fechaGarantia,
        };
      });

      const { data, error } = await supabase
        .from('entregas')
        .insert(entregas)
        .select();

      if (error) {
        console.error('❌ Error creating deliveries:', error);
        toast.error(`Error al registrar entregas: ${error.message}`);
        throw error;
      }

      console.log('✅ Deliveries created successfully');
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entregas-individuales'] });
      queryClient.invalidateQueries({ queryKey: ['entregas-existentes'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-list'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      toast.success("Entregas registradas exitosamente");
    },
  });
}

// Hook para obtener garantías próximas a vencer
export function useGarantiasProximasVencer() {
  return useQuery({
    queryKey: ['garantias-proximas-vencer'],
    queryFn: async () => {
      const fechaLimite = new Date();
      fechaLimite.setDate(fechaLimite.getDate() + 7); // Próximos 7 días
      
      const { data, error } = await supabase
        .from('entregas')
        .select(`
          *,
          ticket:ticket_id (
            tic_id,
            cliente:cliente_id (
              cli_nombre,
              cli_telefono
            )
          ),
          electrodomestico:elec_id (
            elec_nombre_obj,
            modelo
          )
        `)
        .lte('fecha_vencimiento_garantia', fechaLimite.toISOString())
        .gte('fecha_vencimiento_garantia', new Date().toISOString())
        .order('fecha_vencimiento_garantia', { ascending: true });

      if (error) {
        console.error('❌ Error fetching warranty expiries:', error);
        throw error;
      }

      return data || [];
    },
    staleTime: 10 * 60 * 1000,
  });
}