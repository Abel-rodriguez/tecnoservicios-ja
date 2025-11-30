import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.55.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Nombres y apellidos para generar datos realistas
const nombres = ['Juan', 'María', 'Carlos', 'Ana', 'Luis', 'Carmen', 'José', 'Laura', 'Miguel', 'Isabel'];
const apellidos = ['García', 'Rodríguez', 'Martínez', 'López', 'González', 'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Flores'];
const electrodomesticos = ['Refrigerador', 'Lavadora', 'Secadora', 'Microondas', 'Horno', 'Licuadora', 'Batidora', 'Tostadora', 'Cafetera', 'Aspiradora'];
const marcas = ['Samsung', 'LG', 'Whirlpool', 'Mabe', 'GE', 'Electrolux', 'Bosch', 'Daewoo'];
const fallas = ['No enciende', 'Hace ruido extraño', 'No enfría', 'Fuga de agua', 'No calienta', 'Error en display', 'No funciona motor', 'Problema eléctrico'];
const ubicaciones = ['Taller', 'Almacén', 'Casa'];
const productosInventario = ['Capacitor', 'Termostato', 'Motor', 'Compresor', 'Resistencia', 'Filtro', 'Correa', 'Válvula', 'Sensor', 'Relay'];
const categorias = ['Repuestos Eléctricos', 'Repuestos Mecánicos', 'Accesorios', 'Herramientas'];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDate(daysBack: number): string {
  const date = new Date();
  date.setDate(date.getDate() - getRandomInt(0, daysBack));
  return date.toISOString();
}

function generateCedula(): number {
  return getRandomInt(1000000, 9999999);
}

function generatePhone(): string {
  return `809${getRandomInt(1000000, 9999999)}`;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { count, batchNumber, totalBatches } = await req.json();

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

    console.log(`Starting batch ${batchNumber}/${totalBatches} - Inserting ${count} records...`);

    // Obtener usuarios de prueba
    const { data: testUsers } = await supabaseClient
      .from('profiles')
      .select('usuario_id, nombre, apellido, rol')
      .in('rol', ['admin', 'tecnico', 'recepcion'])
      .eq('apellido', 'Test');

    if (!testUsers || testUsers.length === 0) {
      throw new Error('No se encontraron usuarios de prueba. Crea primero los usuarios de prueba.');
    }

    const adminUser = testUsers.find(u => u.rol === 'admin');
    const tecnicoUser = testUsers.find(u => u.rol === 'tecnico');
    const recepcionUser = testUsers.find(u => u.rol === 'recepcion');

    if (!adminUser || !tecnicoUser || !recepcionUser) {
      throw new Error('No se encontraron todos los usuarios de prueba necesarios (admin, tecnico, recepcion)');
    }

    // Obtener estados de reparación
    const { data: estados } = await supabaseClient.from('estado_rep').select('*');
    // Build a safe map of estado name -> id and helper with fallback
    const estadoMap = new Map((estados ?? []).map((e: any) => [e.est_rep_estado, e.est_rep_id]));
    const getEstadoId = (name: string): number | undefined => {
      if (estadoMap.has(name)) return estadoMap.get(name);
      // Fallbacks: try common aliases
      const alias: Record<string, string> = {
        'Pendiente': 'En Diagnóstico',
      };
      const resolved = alias[name];
      if (resolved && estadoMap.has(resolved)) return estadoMap.get(resolved);
      // Final fallback: first available id
      for (const v of estadoMap.values()) return v;
      return undefined;
    };

    // Obtener tipos de reparación
    const { data: tiposRep } = await supabaseClient.from('tipo_reparacion').select('*');
    
    if (!tiposRep || tiposRep.length === 0) {
      throw new Error('No se encontraron tipos de reparación en la base de datos');
    }

    // Obtener categorías de inventario
    const { data: categoriasInventario } = await supabaseClient.from('categorias_inventario').select('*');

    const insertedData = {
      clientes: 0,
      electrodomesticos: 0,
      tickets: 0,
      reparaciones: 0,
      entregas: 0,
      productos: 0
    };

    for (let i = 0; i < count; i++) {
      // 1. Crear productos de inventario (uno cada 5 iteraciones)
      if (i % 5 === 0 && categoriasInventario && categoriasInventario.length > 0) {
        const productoData = {
          producto_nombre: getRandomElement(productosInventario),
          categoria_id: getRandomElement(categoriasInventario).categoria_id,
          descripcion: 'Producto de prueba generado automáticamente',
          codigo_producto: `PROD-${getRandomInt(1000, 9999)}`,
          precio: getRandomInt(100, 5000),
          stock_actual: getRandomInt(5, 50),
          stock_minimo: getRandomInt(2, 10),
          ubicacion: getRandomElement(ubicaciones),
          creado_por: `${adminUser.nombre} ${adminUser.apellido}`
        };

        const { error: productoError } = await supabaseClient
          .from('productos_inventario')
          .insert(productoData);

        if (!productoError) {
          insertedData.productos++;
        }
      }

      // 2. Crear cliente (creado por recepcionista)
      const clienteData = {
        cli_nombre: `${getRandomElement(nombres)} ${getRandomElement(apellidos)}`,
        cli_cedula: generateCedula(),
        cli_telefono: generatePhone(),
        cli_telefono2: Math.random() > 0.5 ? generatePhone() : null,
        creado_por: `${recepcionUser.nombre} ${recepcionUser.apellido}`
      };

      const { data: cliente, error: clienteError } = await supabaseClient
        .from('cliente')
        .insert(clienteData)
        .select()
        .single();

      if (clienteError) {
        console.error('Error creating cliente:', clienteError);
        continue;
      }

      insertedData.clientes++;

      // 3. Crear electrodomésticos (1-3 por cliente)
      const numElectros = getRandomInt(1, 3);
      const electroIds = [];

      for (let j = 0; j < numElectros; j++) {
        const electroData = {
          cliente_id: cliente.cliente_id,
          elec_nombre_obj: getRandomElement(electrodomesticos),
          modelo: `${getRandomElement(marcas)}-${getRandomInt(1000, 9999)}`,
          elec_falla: getRandomElement(fallas),
          elec_ubicacion: getRandomElement(ubicaciones),
          creado_por: `${recepcionUser.nombre} ${recepcionUser.apellido}`
        };

        const { data: electro, error: electroError } = await supabaseClient
          .from('electrodomesticos')
          .insert(electroData)
          .select()
          .single();

        if (!electroError && electro) {
          electroIds.push(electro.elec_id);
          insertedData.electrodomesticos++;
        }
      }

      if (electroIds.length === 0) continue;

      // 4. Crear ticket
      const ticketData = {
        cliente_id: cliente.cliente_id,
        tic_fecha: getRandomDate(30),
        tic_note: `Ticket de prueba generado automáticamente`,
        creado_por: `${recepcionUser.nombre} ${recepcionUser.apellido}`
      };

      const { data: ticket, error: ticketError } = await supabaseClient
        .from('ticket')
        .insert(ticketData)
        .select()
        .single();

      if (ticketError) {
        console.error('Error creating ticket:', ticketError);
        continue;
      }

      insertedData.tickets++;

      // 5. Asociar electrodomésticos al ticket
      for (const elecId of electroIds) {
        await supabaseClient
          .from('ticket_electrodomestico')
          .insert({
            ticket_id: ticket.tic_id,
            elec_id: elecId
          });
      }

      // 6. Crear reparaciones (80% de probabilidad)
      if (Math.random() > 0.2) {
        const reparacionData: any = {
          cliente_id: cliente.cliente_id,
          elec_id: electroIds[0],
          rep_falla_ec: getRandomElement(fallas),
          rep_fecha_inicio: getRandomDate(25)
        };

        // 60% de reparaciones finalizadas
        if (Math.random() > 0.4) {
          reparacionData.rep_fecha_fin = getRandomDate(5);
        }

        const { data: reparacion, error: repError } = await supabaseClient
          .from('reparacion')
          .insert(reparacionData)
          .select()
          .single();

        if (!repError && reparacion) {
          insertedData.reparaciones++;

          // Actualizar ticket con rep_id
          await supabaseClient
            .from('ticket')
            .update({ rep_id: reparacion.rep_id })
            .eq('tic_id', ticket.tic_id);

          // Crear detalle de reparación
          const tipoRep = getRandomElement(tiposRep);
          await supabaseClient
            .from('reparacion_detalle')
            .insert({
              rep_id: reparacion.rep_id,
              tic_id: ticket.tic_id,
              elec_id: electroIds[0],
              tipo_reparacion_id: tipoRep.tipo_id,
              falla_reparada: getRandomElement(fallas),
              costo_reparacion: getRandomInt(500, 5000),
              creado_por: `${tecnicoUser.nombre} ${tecnicoUser.apellido}`
            });

          // Crear estado de reparación
          let estadoId = getEstadoId('En Diagnóstico') ?? getEstadoId('En Proceso');
          if (reparacion.rep_fecha_fin) {
            estadoId = getEstadoId('Reparado');
          } else if (Math.random() > 0.5) {
            estadoId = getEstadoId('En Proceso');
          }

          if (estadoId) {
            await supabaseClient
              .from('reparacion_estado')
              .insert({
                rep_id: reparacion.rep_id,
                est_rep_id: estadoId
              });
          }

          // 7. Crear entregas (solo si reparación está finalizada)
          if (reparacion.rep_fecha_fin) {
            // Decidir si entregar todos o solo algunos electrodomésticos
            const electrosAEntregar = Math.random() > 0.3 
              ? electroIds 
              : [electroIds[0]]; // Entrega parcial

            for (const elecId of electrosAEntregar) {
              const entregaData = {
                ticket_id: ticket.tic_id,
                elec_id: elecId,
                fecha_entrega: getRandomDate(3),
                monto_pagado: getRandomInt(500, 5000),
                notas: 'Entregado en buen estado',
                entregado_por: `${recepcionUser.nombre} ${recepcionUser.apellido}`,
                recibido_por: cliente.cli_nombre
              };

              const { error: entregaError } = await supabaseClient
                .from('entregas')
                .insert(entregaData);

              if (!entregaError) {
                insertedData.entregas++;
              }
            }
          }
        }
      }

      // Pequeña pausa entre iteraciones
      if (i < count - 1 && i % 5 === 0) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }

    console.log(`Batch ${batchNumber}/${totalBatches} completed:`, insertedData);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Lote ${batchNumber}/${totalBatches} insertado correctamente`,
        inserted: insertedData,
        batch: batchNumber,
        total: totalBatches
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error inserting test data:', error);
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
