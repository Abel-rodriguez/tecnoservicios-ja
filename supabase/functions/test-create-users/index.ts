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

    console.log('Creating test users...');

    const testUsers = [
      {
        email: 'admin.test@tecnoservicios.com',
        password: 'Test123!Admin',
        username: 'admin_test',
        nombre: 'Admin',
        apellido: 'Test',
        rol: 'admin'
      },
      {
        email: 'tecnico.test@tecnoservicios.com',
        password: 'Test123!Tecnico',
        username: 'tecnico_test',
        nombre: 'Técnico',
        apellido: 'Test',
        rol: 'tecnico'
      },
      {
        email: 'recepcion.test@tecnoservicios.com',
        password: 'Test123!Recepcion',
        username: 'recepcion_test',
        nombre: 'Recepción',
        apellido: 'Test',
        rol: 'recepcion'
      }
    ];

    const createdUsers = [];

    for (const userData of testUsers) {
      // Verificar si el usuario ya existe
      const { data: existingProfile } = await supabaseClient
        .from('profiles')
        .select('id')
        .eq('email', userData.email)
        .single();

      if (existingProfile) {
        console.log(`User ${userData.email} already exists, skipping...`);
        createdUsers.push({ email: userData.email, status: 'already_exists' });
        continue;
      }

      // Crear usuario en auth
      const { data: authData, error: authError } = await supabaseClient.auth.admin.createUser({
        email: userData.email,
        password: userData.password,
        email_confirm: true,
        user_metadata: {
          username: userData.username,
          nombre: userData.nombre,
          apellido: userData.apellido,
          rol: userData.rol
        }
      });

      if (authError) {
        console.error(`Error creating auth user ${userData.email}:`, authError);
        throw authError;
      }

      console.log(`Created auth user: ${userData.email}`);

      // El trigger handle_new_user ya debería crear el perfil
      // Esperar un poco para que se ejecute el trigger
      await new Promise(resolve => setTimeout(resolve, 500));

      // Verificar que el perfil se creó correctamente
      const { data: newProfile, error: profileError } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError || !newProfile) {
        console.error(`Error verifying profile for ${userData.email}:`, profileError);
        throw new Error(`No se pudo verificar el perfil para ${userData.email}`);
      }

      console.log(`Profile created for ${userData.email}:`, newProfile);

      createdUsers.push({
        email: userData.email,
        username: userData.username,
        rol: userData.rol,
        status: 'created',
        profile_id: newProfile.id,
        usuario_id: newProfile.usuario_id
      });
    }

    console.log('Test users creation completed');

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Usuarios de prueba creados exitosamente',
        users: createdUsers
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error creating test users:', error);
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
