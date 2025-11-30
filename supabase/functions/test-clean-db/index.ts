import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.55.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Create client with anon key for JWT validation
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No se proporcionó token de autenticación');
    }

    const anonClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: authHeader }
        },
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    const { data: { user }, error: userError } = await anonClient.auth.getUser();

    if (userError || !user) {
      console.error('User authentication error:', userError);
      throw new Error('Usuario no autenticado');
    }

    // Create service role client for admin operations
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    const { data: profile } = await supabaseClient
      .from('profiles')
      .select('rol')
      .eq('id', user.id)
      .single();

    if (profile?.rol !== 'admin') {
      throw new Error('Solo los administradores pueden ejecutar esta operación');
    }

    console.log('Starting database cleanup...');

    // Orden de eliminación para respetar foreign keys
    // 1. Abonos de entregas
    await supabaseClient.from('abonos_entrega').delete().neq('abono_id', 0);
    
    // 2. Entregas
    await supabaseClient.from('entregas').delete().neq('entrega_id', 0);
    
    // 3. Reparación estado
    await supabaseClient.from('reparacion_estado').delete().neq('rep_id', 0);
    
    // 4. Reparación detalle
    await supabaseClient.from('reparacion_detalle').delete().neq('detalle_id', 0);
    
    // 5. Ticket-Electrodoméstico associations
    await supabaseClient.from('ticket_electrodomestico').delete().neq('id', 0);
    
    // 6. Tickets
    await supabaseClient.from('ticket').delete().neq('tic_id', 0);
    
    // 7. Reparaciones
    await supabaseClient.from('reparacion').delete().neq('rep_id', 0);
    
    // 8. Electrodomésticos
    await supabaseClient.from('electrodomesticos').delete().neq('elec_id', 0);
    
    // 9. Clientes
    await supabaseClient.from('cliente').delete().neq('cliente_id', 0);
    
    // 10. Productos inventario
    await supabaseClient.from('productos_inventario').delete().neq('producto_id', 0);
    
    // 11. Notificaciones
    await supabaseClient.from('notificaciones').delete().neq('notificacion_id', 0);
    
    // 12. Eventos calendario
    await supabaseClient.from('eventos_calendario').delete().neq('evento_id', 0);
    
    // 13. Preferencias usuario
    await supabaseClient.from('preferencias_usuario').delete().neq('pref_id', 0);
    
    // 14. Configuración usuario
    await supabaseClient.from('configuracion_usuario').delete().neq('config_id', 0);
    
    // 15. Sesiones usuario
    await supabaseClient.from('sesiones_usuario').delete().neq('sesion_id', 0);

    // NO eliminamos:
    // - profiles (usuarios del sistema)
    // - estado_rep (estados de reparación - constantes)
    // - tipo_reparacion (tipos de reparación - constantes)
    // - idiomas (idiomas - constantes)
    // - temas (temas - constantes)
    // - paletas (paletas de colores - constantes)
    // - categorias_inventario (categorías - constantes)
    // - configuracion_sistema (configuración del sistema)
    // - dias_festivos (días festivos)
    // - auditoria (registro de auditoría)

    // Reiniciar secuencias de IDs
    await supabaseClient.rpc('reset_sequences');

    console.log('Database cleanup and sequence reset completed successfully');

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Base de datos limpiada exitosamente'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error cleaning database:', error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
