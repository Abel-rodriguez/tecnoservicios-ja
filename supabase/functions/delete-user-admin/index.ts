import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('🗑️ Starting user deletion process...');

    // Create a Supabase client with the service role key
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    )

    // Get the authorization header from the request to verify the caller
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      console.error('❌ No authorization header provided');
      return new Response(
        JSON.stringify({ error: 'No authorization header' }),
        { 
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // Verify the caller is authenticated
    const token = authHeader.replace('Bearer ', '')
    const { data: { user: caller }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError || !caller) {
      console.error('❌ Authentication failed:', authError);
      return new Response(
        JSON.stringify({ error: 'Authentication failed' }),
        { 
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    console.log('✅ Caller authenticated:', caller.id);

    // Check if the caller is an admin
    const { data: callerProfile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('rol')
      .eq('id', caller.id)
      .single()

    if (profileError || callerProfile?.rol !== 'admin') {
      console.error('❌ Caller is not an admin');
      return new Response(
        JSON.stringify({ error: 'Unauthorized - Admin access required' }),
        { 
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    console.log('✅ Caller is admin, proceeding with deletion');

    // Get the user ID to delete from the request body
    const { userId } = await req.json()

    if (!userId) {
      console.error('❌ No userId provided');
      return new Response(
        JSON.stringify({ error: 'userId is required' }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    console.log('🗑️ Deleting user:', userId);

    // First, get the user's name from profiles
    const { data: profileData, error: profileFetchError } = await supabaseAdmin
      .from('profiles')
      .select('nombre, apellido')
      .eq('id', userId)
      .single();

    if (profileFetchError || !profileData) {
      console.error('❌ Error fetching profile:', profileFetchError);
      return new Response(
        JSON.stringify({ error: 'User profile not found' }),
        { 
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    const nombreCompleto = `${profileData.nombre} ${profileData.apellido} (Usuario eliminado)`;
    console.log('✅ User to mark as deleted:', nombreCompleto);

    // Update all records with the user's name + "(Usuario eliminado)"
    console.log('🔄 Updating records with deleted user marker...');
    
    // Update tickets created by this user
    await supabaseAdmin.from('ticket').update({ creado_por: nombreCompleto }).eq('creado_por', `${profileData.nombre} ${profileData.apellido}`);
    
    // Update electrodomesticos created by this user
    await supabaseAdmin.from('electrodomesticos').update({ creado_por: nombreCompleto }).eq('creado_por', `${profileData.nombre} ${profileData.apellido}`);
    
    // Update reparacion_detalle created by this user
    await supabaseAdmin.from('reparacion_detalle').update({ creado_por: nombreCompleto }).eq('creado_por', `${profileData.nombre} ${profileData.apellido}`);
    
    // Update cliente created by this user
    await supabaseAdmin.from('cliente').update({ creado_por: nombreCompleto }).eq('creado_por', `${profileData.nombre} ${profileData.apellido}`);
    
    // Update abonos_entrega created by this user
    await supabaseAdmin.from('abonos_entrega').update({ creado_por: nombreCompleto }).eq('creado_por', `${profileData.nombre} ${profileData.apellido}`);
    
    // Update productos_inventario modified by this user
    await supabaseAdmin.from('productos_inventario').update({ modificado_por: nombreCompleto }).eq('modificado_por', `${profileData.nombre} ${profileData.apellido}`);
    
    // Update entregas delivered by this user
    await supabaseAdmin.from('entregas').update({ entregado_por: nombreCompleto }).eq('entregado_por', `${profileData.nombre} ${profileData.apellido}`);

    console.log('✅ Records updated with deleted user marker');

    // Delete the profile record
    console.log('🗑️ Deleting profile record...');
    const { error: profileDeleteError } = await supabaseAdmin
      .from('profiles')
      .delete()
      .eq('id', userId);

    if (profileDeleteError) {
      console.error('❌ Error deleting profile:', profileDeleteError);
      return new Response(
        JSON.stringify({ error: `Failed to delete profile: ${profileDeleteError.message}` }),
        { 
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    console.log('✅ Profile deleted');

    // Now delete the user using the Admin API
    const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(userId)

    if (deleteError) {
      console.error('❌ Error deleting user:', deleteError);
      return new Response(
        JSON.stringify({ error: deleteError.message }),
        { 
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    console.log('✅ User deleted successfully');

    return new Response(
      JSON.stringify({ 
        message: 'User deleted successfully',
        userId
      }),
      { 
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )

  } catch (error) {
    console.error('❌ Unexpected error:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})
