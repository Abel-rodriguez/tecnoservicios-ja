import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

// Hook optimizado para obtener TODAS las estadísticas sin límites
export function useStatsData() {
  return useQuery({
    queryKey: ['stats-all-data'],
    queryFn: async () => {
      console.log('📊 Fetching ALL stats data...');
      
      try {
        // Fetch ALL clients with ALL columns
        const { data: clientes, error: clientesError, count: clientesCount } = await supabase
          .from('cliente')
          .select('*', { count: 'exact' })
          .order('cli_fecha_registro', { ascending: false });
        
        if (clientesError) throw clientesError;
        console.log(`✅ Clients: ${clientes?.length || 0} records`);

        // Fetch ALL tickets with relations
        const { data: tickets, error: ticketsError, count: ticketsCount } = await supabase
          .from('ticket')
          .select(`
            *,
            cliente:cliente_id(cli_nombre, cli_cedula, cli_telefono),
            reparacion:rep_id(rep_falla_ec, rep_fecha_inicio, rep_fecha_fin)
          `, { count: 'exact' })
          .order('tic_fecha', { ascending: false });
        
        if (ticketsError) throw ticketsError;
        console.log(`✅ Tickets: ${tickets?.length || 0} records`);

        // Fetch ALL repairs with full details
        const { data: reparaciones, error: reparacionesError, count: reparacionesCount } = await supabase
          .from('vista_reparaciones_completas')
          .select('*', { count: 'exact' })
          .order('rep_fecha_inicio', { ascending: false });
        
        if (reparacionesError) throw reparacionesError;
        console.log(`✅ Repairs: ${reparaciones?.length || 0} records`);

        // Fetch ALL deliveries with relations
        const { data: entregas, error: entregasError, count: entregasCount } = await supabase
          .from('entregas')
          .select(`
            *,
            ticket:ticket_id(
              tic_id,
              cliente:cliente_id(cli_nombre, cli_cedula, cli_telefono)
            ),
            electrodomesticos:elec_id(elec_nombre_obj, modelo)
          `, { count: 'exact' })
          .order('fecha_entrega', { ascending: false });
        
        if (entregasError) throw entregasError;
        console.log(`✅ Deliveries: ${entregas?.length || 0} records`);

        // Fetch ALL repair details
        const { data: reparacionDetalle, error: detalleError, count: detalleCount } = await supabase
          .from('reparacion_detalle')
          .select('*', { count: 'exact' })
          .order('fecha_reparacion', { ascending: false });
        
        if (detalleError) throw detalleError;
        console.log(`✅ Repair details: ${reparacionDetalle?.length || 0} records`);

        // Fetch ALL electrodomesticos
        const { data: electrodomesticos, error: electrosError } = await supabase
          .from('electrodomesticos')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (electrosError) throw electrosError;
        console.log(`✅ Equipment: ${electrodomesticos?.length || 0} records`);

        console.log(`📊 Total: ${clientesCount} clients, ${ticketsCount} tickets, ${reparacionesCount} repairs, ${entregasCount} deliveries`);

        return {
          clientes: clientes || [],
          tickets: tickets || [],
          reparaciones: reparaciones || [],
          entregas: entregas || [],
          reparacionDetalle: reparacionDetalle || [],
          electrodomesticos: electrodomesticos || [],
          totalCounts: {
            clientes: clientesCount || 0,
            tickets: ticketsCount || 0,
            reparaciones: reparacionesCount || 0,
            entregas: entregasCount || 0,
            reparacionDetalle: detalleCount || 0
          }
        };
      } catch (error) {
        console.error('❌ Fatal error fetching stats data:', error);
        throw error;
      }
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 2,
  });
}

// Hook para estadísticas de clientes con métricas detalladas
export function useClientStats() {
  return useQuery({
    queryKey: ['client-stats-detailed'],
    queryFn: async () => {
      console.log('👥 Fetching detailed client statistics...');
      
      try {
        // Get ALL clients with their ticket counts (no limit)
        const { data: clientsWithTickets, error, count } = await supabase
          .from('cliente')
          .select(`
            cliente_id,
            cli_nombre,
            cli_fecha_registro,
            tickets:ticket(tic_id, tic_fecha)
          `, { count: 'exact' })
          .order('cli_fecha_registro', { ascending: false })
          .range(0, 100000);
        
        if (error) {
          console.error('❌ Error fetching client stats:', error);
          throw error;
        }

        console.log(`📊 Loaded ${clientsWithTickets?.length || 0} clients for statistics, count: ${count}`);

        // Calculate monthly registrations for the last 12 months
        const now = new Date();
        const monthlyData = Array.from({ length: 12 }, (_, i) => {
          const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
          return {
            month: monthDate.toLocaleDateString('es', { month: 'short', year: 'numeric' }),
            count: 0,
            date: monthDate
          };
        }).reverse();

        // Count clients per month
        clientsWithTickets?.forEach((client: any) => {
          const registrationDate = new Date(client.cli_fecha_registro);
          const monthIndex = monthlyData.findIndex(m => 
            m.date.getMonth() === registrationDate.getMonth() &&
            m.date.getFullYear() === registrationDate.getFullYear()
          );
          if (monthIndex !== -1) {
            monthlyData[monthIndex].count++;
          }
        });

        // Calculate this month and last month
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        
        const newThisMonth = clientsWithTickets?.filter((c: any) => 
          new Date(c.cli_fecha_registro) >= thisMonth
        ).length || 0;

        const newLastMonth = clientsWithTickets?.filter((c: any) => {
          const regDate = new Date(c.cli_fecha_registro);
          return regDate >= lastMonth && regDate < thisMonth;
        }).length || 0;

        // Top clients by number of tickets
        const topClients = clientsWithTickets
          ?.map((client: any) => ({
            name: client.cli_nombre,
            tickets: client.tickets?.length || 0
          }))
          .filter((c: any) => c.tickets > 0)
          .sort((a: any, b: any) => b.tickets - a.tickets)
          .slice(0, 10) || [];

        // Activity distribution
        const activeClients = clientsWithTickets?.filter((c: any) => c.tickets?.length > 0).length || 0;
        const inactiveClients = (clientsWithTickets?.length || 0) - activeClients;

        console.log(`✅ Client statistics: ${clientsWithTickets?.length} total, ${newThisMonth} new this month, ${activeClients} active`);

        return {
          total: clientsWithTickets?.length || 0,
          newThisMonth,
          newLastMonth,
          monthlyGrowth: newLastMonth > 0 ? ((newThisMonth - newLastMonth) / newLastMonth * 100).toFixed(1) : '0',
          monthlyRegistrations: monthlyData,
          topClients,
          activeClients,
          inactiveClients,
          activityDistribution: [
            { name: 'Con servicios', value: activeClients },
            { name: 'Sin servicios', value: inactiveClients }
          ]
        };
      } catch (error) {
        console.error('❌ Fatal error fetching client stats:', error);
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 3,
  });
}
