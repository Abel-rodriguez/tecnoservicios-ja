import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface Abono {
  abono_id: number;
  entrega_id: number;
  monto_abonado: number;
  fecha_abono: string;
  notas?: string;
  creado_por?: string;
  created_at: string;
}

// Hook para obtener abonos de una entrega
export function useAbonosEntrega(entregaId?: number) {
  return useQuery({
    queryKey: ['abonos', entregaId],
    queryFn: async () => {
      if (!entregaId) return [];
      
      const { data, error } = await supabase
        .from('abonos_entrega')
        .select('*')
        .eq('entrega_id', entregaId)
        .order('fecha_abono', { ascending: false });
      
      if (error) {
        console.error('Error al obtener abonos:', error);
        toast.error(`Error al cargar abonos: ${error.message}`);
        throw error;
      }
      
      return data || [];
    },
    enabled: !!entregaId,
  });
}

// Hook para crear un abono
export function useCreateAbono() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (abonoData: {
      entrega_id: number;
      elec_id: number;
      monto_abonado: number;
      notas?: string;
    }) => {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Usuario no autenticado');
      
      const { data: profile } = await supabase
        .from('profiles')
        .select('nombre, apellido')
        .eq('id', user.id)
        .single();
      
      const nombreCompleto = profile ? `${profile.nombre} ${profile.apellido}` : undefined;
      
      // Crear el abono
      const { data, error } = await supabase
        .from('abonos_entrega')
        .insert({
          entrega_id: abonoData.entrega_id,
          monto_abonado: abonoData.monto_abonado,
          notas: abonoData.notas,
          creado_por: nombreCompleto
        })
        .select()
        .single();
      
      if (error) {
        console.error('Error al crear abono:', error);
        toast.error(`Error al registrar abono: ${error.message}`);
        throw error;
      }
      
      // Verificar si el pago está completo después de este abono
      const { data: entrega } = await supabase
        .from('entregas')
        .select('monto_pagado, ticket_id')
        .eq('entrega_id', abonoData.entrega_id)
        .single();
      
      if (entrega) {
        const { data: reparacionDetalle } = await supabase
          .from('reparacion_detalle')
          .select('costo_reparacion')
          .eq('tic_id', entrega.ticket_id)
          .eq('elec_id', abonoData.elec_id)
          .single();
        
        const { data: abonos } = await supabase
          .from('abonos_entrega')
          .select('monto_abonado')
          .eq('entrega_id', abonoData.entrega_id);
        
        const costoTotal = Number(reparacionDetalle?.costo_reparacion || entrega.monto_pagado);
        const montoPagadoInicial = Number(entrega.monto_pagado);
        const totalAbonos = (abonos || []).reduce((sum, a) => sum + Number(a.monto_abonado), 0);
        const totalPagado = montoPagadoInicial + totalAbonos;
        const montoPendiente = Math.max(0, costoTotal - totalPagado);
        
        // Si el pago está completo, establecer la fecha de garantía
        if (montoPendiente <= 0.01) {
          const fechaGarantia = new Date();
          fechaGarantia.setDate(fechaGarantia.getDate() + 30);
          
          await supabase
            .from('entregas')
            .update({ fecha_vencimiento_garantia: fechaGarantia.toISOString() })
            .eq('entrega_id', abonoData.entrega_id);
        }
      }
      
      toast.success('Abono registrado exitosamente');
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['abonos', variables.entrega_id] });
      queryClient.invalidateQueries({ queryKey: ['entregas'] });
      queryClient.invalidateQueries({ queryKey: ['entrega-payment-status'] });
    },
  });
}

// Hook para obtener el total de abonos y balance
export function useEntregaBalance(entregaId?: number) {
  const { data: abonos = [] } = useAbonosEntrega(entregaId);
  
  return useQuery({
    queryKey: ['entrega-balance', entregaId],
    queryFn: async () => {
      if (!entregaId) return null;
      
      const { data: entrega, error } = await supabase
        .from('entregas')
        .select('monto_pagado')
        .eq('entrega_id', entregaId)
        .single();
      
      if (error) throw error;
      
      const totalAbonado = abonos.reduce((sum, abono) => sum + Number(abono.monto_abonado), 0);
      const montoPendiente = Number(entrega.monto_pagado) - totalAbonado;
      
      return {
        montoTotal: Number(entrega.monto_pagado),
        totalAbonado,
        montoPendiente,
        estaPagado: montoPendiente <= 0,
      };
    },
    enabled: !!entregaId,
  });
}
