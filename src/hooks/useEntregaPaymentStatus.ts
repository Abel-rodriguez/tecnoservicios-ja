import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAbonosEntrega } from './useAbonos';

interface PaymentStatus {
  costoTotal: number;
  montoPagadoInicial: number;
  totalAbonos: number;
  totalPagado: number;
  montoPendiente: number;
  estaPagadoCompleto: boolean;
  porcentajePagado: number;
}

// Hook para obtener el estado de pago de una entrega
export function useEntregaPaymentStatus(entregaId?: number, elecId?: number) {
  const { data: abonos = [] } = useAbonosEntrega(entregaId);

  return useQuery({
    queryKey: ['entrega-payment-status', entregaId, elecId, abonos.length],
    queryFn: async (): Promise<PaymentStatus | null> => {
      if (!entregaId || !elecId) return null;

      // Obtener información de la entrega
      const { data: entrega, error: entregaError } = await supabase
        .from('entregas')
        .select('monto_pagado, ticket_id')
        .eq('entrega_id', entregaId)
        .single();

      if (entregaError || !entrega) {
        console.error('Error fetching entrega:', entregaError);
        return null;
      }

      // Obtener el costo de reparación del electrodoméstico
      const { data: reparacionDetalle, error: reparacionError } = await supabase
        .from('reparacion_detalle')
        .select('costo_reparacion')
        .eq('tic_id', entrega.ticket_id)
        .eq('elec_id', elecId)
        .single();

      if (reparacionError) {
        console.error('Error fetching reparacion detalle:', reparacionError);
        // Si no hay detalle de reparación, asumir que el monto pagado es el total
        const costoTotal = Number(entrega.monto_pagado);
        const totalAbonos = abonos.reduce((sum, abono) => sum + Number(abono.monto_abonado), 0);
        const totalPagado = costoTotal + totalAbonos;

        return {
          costoTotal,
          montoPagadoInicial: costoTotal,
          totalAbonos,
          totalPagado,
          montoPendiente: 0,
          estaPagadoCompleto: true,
          porcentajePagado: 100,
        };
      }

      const costoTotal = Number(reparacionDetalle.costo_reparacion);
      const montoPagadoInicial = Number(entrega.monto_pagado);
      const totalAbonos = abonos.reduce((sum, abono) => sum + Number(abono.monto_abonado), 0);
      const totalPagado = montoPagadoInicial + totalAbonos;
      const montoPendiente = Math.max(0, costoTotal - totalPagado);
      const estaPagadoCompleto = montoPendiente <= 0.01; // Tolerancia de 1 centavo
      const porcentajePagado = costoTotal > 0 ? Math.min(100, (totalPagado / costoTotal) * 100) : 100;

      return {
        costoTotal,
        montoPagadoInicial,
        totalAbonos,
        totalPagado,
        montoPendiente,
        estaPagadoCompleto,
        porcentajePagado,
      };
    },
    enabled: !!entregaId && !!elecId,
    staleTime: 1 * 60 * 1000,
  });
}

// Hook para obtener todas las entregas con estado de pago
export function useEntregasConEstadoPago() {
  return useQuery({
    queryKey: ['entregas-con-estado-pago'],
    queryFn: async () => {
      const { data: entregas, error } = await supabase
        .from('entregas')
        .select(`
          *,
          ticket:ticket_id (
            tic_id,
            cliente:cliente_id (
              cli_nombre,
              cli_cedula,
              cli_telefono
            )
          ),
          electrodomestico:elec_id (
            elec_id,
            elec_nombre_obj,
            modelo
          )
        `)
        .order('fecha_entrega', { ascending: false });

      if (error) {
        console.error('Error fetching entregas:', error);
        throw error;
      }

      // Para cada entrega, calcular su estado de pago
      const entregasConEstado = await Promise.all(
        (entregas || []).map(async (entrega) => {
          const { data: reparacionDetalle } = await supabase
            .from('reparacion_detalle')
            .select('costo_reparacion')
            .eq('tic_id', entrega.ticket_id)
            .eq('elec_id', entrega.elec_id)
            .single();

          const { data: abonos } = await supabase
            .from('abonos_entrega')
            .select('monto_abonado')
            .eq('entrega_id', entrega.entrega_id);

          const costoTotal = Number(reparacionDetalle?.costo_reparacion || entrega.monto_pagado);
          const montoPagadoInicial = Number(entrega.monto_pagado);
          const totalAbonos = (abonos || []).reduce((sum, a) => sum + Number(a.monto_abonado), 0);
          const totalPagado = montoPagadoInicial + totalAbonos;
          const montoPendiente = Math.max(0, costoTotal - totalPagado);

          return {
            ...entrega,
            paymentStatus: {
              costoTotal,
              montoPagadoInicial,
              totalAbonos,
              totalPagado,
              montoPendiente,
              estaPagadoCompleto: montoPendiente <= 0.01,
              porcentajePagado: costoTotal > 0 ? Math.min(100, (totalPagado / costoTotal) * 100) : 100,
            },
          };
        })
      );

      return entregasConEstado;
    },
    staleTime: 5 * 60 * 1000,
  });
}
