const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Credenciales SMTP directas
const smtpEmail = Deno.env.get('SMTP_EMAIL') as string;
const smtpPassword = Deno.env.get('SMTP_PASSWORD') as string;

// Templates HTML
function getSignupConfirmationTemplate(confirmLink: string, token: string): string {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif; background-color: #ffffff; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <div style="width: 64px; height: 64px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
          <span style="font-size: 32px;">🔧</span>
        </div>
        <h1 style="color: #333; font-size: 28px; font-weight: bold; margin: 0;">
          TecnoServicios
        </h1>
        <p style="color: #666; font-size: 16px; margin: 10px 0 0 0;">Sistema de Gestión</p>
      </div>
      
      <div style="background-color: #f8f9fa; border-radius: 12px; padding: 30px; margin-bottom: 20px;">
        <h2 style="color: #333; font-size: 24px; font-weight: bold; margin: 0 0 20px 0;">
          ✨ ¡Bienvenido!
        </h2>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          ¡Gracias por registrarte! Para completar tu registro y activar tu cuenta, confirma tu correo electrónico haciendo clic en el botón de abajo:
        </p>
        
        <a href="${confirmLink}" 
           target="_blank" 
           style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-size: 16px; font-weight: 600; margin-bottom: 20px;">
          Confirmar mi correo
        </a>
        
        <p style="color: #666; font-size: 14px; margin: 20px 0 10px 0;">
          O copia y pega este enlace en tu navegador:
        </p>
        
        <div style="background-color: #ffffff; border: 2px dashed #e0e0e0; border-radius: 8px; padding: 12px; margin-bottom: 20px; word-break: break-all;">
          <a href="${confirmLink}" style="color: #667eea; font-size: 12px; text-decoration: none;">
            ${confirmLink}
          </a>
      </div>
      
      <div style="text-align: center; padding: 20px 0; border-top: 1px solid #e0e0e0;">
        <p style="color: #999; font-size: 14px; margin: 0 0 10px 0;">
          Si no creaste una cuenta en TecnoServicios, puedes ignorar este correo de forma segura.
        </p>
        <p style="color: #999; font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} TecnoServicios - Sistema de Gestión
        </p>
      </div>
    </div>
  </body>
</html>`;
}

function getMagicLinkTemplate(magicLink: string, token: string): string {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif; background-color: #ffffff; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <div style="width: 64px; height: 64px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
          <span style="font-size: 32px;">🔧</span>
        </div>
        <h1 style="color: #333; font-size: 28px; font-weight: bold; margin: 0;">
          TecnoServicios
        </h1>
        <p style="color: #666; font-size: 16px; margin: 10px 0 0 0;">Sistema de Gestión</p>
      </div>
      
      <div style="background-color: #f8f9fa; border-radius: 12px; padding: 30px; margin-bottom: 20px;">
        <h2 style="color: #333; font-size: 24px; font-weight: bold; margin: 0 0 20px 0;">
          🔐 Acceso Rápido
        </h2>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          Haz clic en el botón de abajo para iniciar sesión sin contraseña:
        </p>
        
        <a href="${magicLink}" 
           target="_blank" 
           style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-size: 16px; font-weight: 600; margin-bottom: 20px;">
          Iniciar Sesión
        </a>
        
        <p style="color: #666; font-size: 14px; margin: 20px 0 10px 0;">
          O copia y pega este enlace en tu navegador:
        </p>
        
        <div style="background-color: #ffffff; border: 2px dashed #e0e0e0; border-radius: 8px; padding: 12px; margin-bottom: 20px; word-break: break-all;">
          <a href="${magicLink}" style="color: #667eea; font-size: 12px; text-decoration: none;">
            ${magicLink}
          </a>
        </div>
        
        <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 12px 16px; border-radius: 4px; margin-top: 20px;">
          <p style="color: #856404; font-size: 14px; margin: 0;">
            <strong>⚠️ Importante:</strong> Este enlace expirará en 1 hora por seguridad.
          </p>
        </div>
      </div>
      
      <div style="text-align: center; padding: 20px 0; border-top: 1px solid #e0e0e0;">
        <p style="color: #999; font-size: 14px; margin: 0 0 10px 0;">
          Si no solicitaste este acceso, puedes ignorar este correo de forma segura.
        </p>
        <p style="color: #999; font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} TecnoServicios - Sistema de Gestión
        </p>
      </div>
    </div>
  </body>
</html>`;
}

function getPasswordRecoveryTemplate(resetLink: string, token: string): string {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif; background-color: #ffffff; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <div style="width: 64px; height: 64px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
          <span style="font-size: 32px;">🔧</span>
        </div>
        <h1 style="color: #333; font-size: 28px; font-weight: bold; margin: 0;">
          TecnoServicios
        </h1>
        <p style="color: #666; font-size: 16px; margin: 10px 0 0 0;">Sistema de Gestión</p>
      </div>
      
      <div style="background-color: #f8f9fa; border-radius: 12px; padding: 30px; margin-bottom: 20px;">
        <h2 style="color: #333; font-size: 24px; font-weight: bold; margin: 0 0 20px 0;">
          🔑 Recuperación de Contraseña
        </h2>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          Hemos recibido una solicitud para restablecer tu contraseña. Haz clic en el botón de abajo para crear una nueva contraseña:
        </p>
        
        <a href="${resetLink}" 
           target="_blank" 
           style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-size: 16px; font-weight: 600; margin-bottom: 20px;">
          Restablecer mi contraseña
        </a>
        
        <p style="color: #666; font-size: 14px; margin: 20px 0 10px 0;">
          O copia y pega este enlace en tu navegador:
        </p>
        
        <div style="background-color: #ffffff; border: 2px dashed #e0e0e0; border-radius: 8px; padding: 12px; margin-bottom: 20px; word-break: break-all;">
          <a href="${resetLink}" style="color: #667eea; font-size: 12px; text-decoration: none;">
            ${resetLink}
          </a>
        </div>
        
        <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 12px 16px; border-radius: 4px; margin-top: 20px;">
          <p style="color: #856404; font-size: 14px; margin: 0;">
            <strong>⚠️ Importante:</strong> Este enlace expirará en 1 hora por seguridad.
          </p>
        </div>
      </div>
      
      <div style="text-align: center; padding: 20px 0; border-top: 1px solid #e0e0e0;">
        <p style="color: #999; font-size: 14px; margin: 0 0 10px 0;">
          Si no solicitaste restablecer tu contraseña, puedes ignorar este correo de forma segura.
        </p>
        <p style="color: #999; font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} TecnoServicios - Sistema de Gestión
        </p>
      </div>
    </div>
  </body>
</html>`;
}


// Función para enviar email via Gmail SMTP
async function sendEmailSMTP(to: string, subject: string, htmlBody: string): Promise<void> {
  console.log('📧 Sending email via Gmail SMTP to:', to);

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  // Conectar al servidor SMTP de Gmail
  const conn = await Deno.connect({
    hostname: 'smtp.gmail.com',
    port: 587,
  });

  console.log('🔌 Connected to Gmail SMTP server');

  const reader = conn.readable.getReader();
  const writer = conn.writable.getWriter();

  // Helper para leer respuesta
  const readResponse = async (): Promise<string> => {
    const { value } = await reader.read();
    return decoder.decode(value);
  };

  // Helper para enviar comando
  const sendCommand = async (command: string): Promise<void> => {
    console.log('→', command.replace(smtpPassword, '***'));
    await writer.write(encoder.encode(command + '\r\n'));
  };

  try {
    // 1. Leer saludo inicial
    let response = await readResponse();
    console.log('←', response);

    // 2. EHLO
    await sendCommand('EHLO localhost');
    response = await readResponse();
    console.log('←', response);

    // 3. STARTTLS
    await sendCommand('STARTTLS');
    response = await readResponse();
    console.log('←', response);

    // Upgrade a TLS
    const tlsConn = await Deno.startTls(conn, { hostname: 'smtp.gmail.com' });
    const tlsReader = tlsConn.readable.getReader();
    const tlsWriter = tlsConn.writable.getWriter();

    console.log('🔒 TLS connection established');

    // Helper actualizado para TLS
    const tlsReadResponse = async (): Promise<string> => {
      const { value } = await tlsReader.read();
      return decoder.decode(value);
    };

    const tlsSendCommand = async (command: string): Promise<void> => {
      console.log('→', command.replace(smtpPassword, '***'));
      await tlsWriter.write(encoder.encode(command + '\r\n'));
    };

    // 4. EHLO de nuevo después de TLS
    await tlsSendCommand('EHLO localhost');
    response = await tlsReadResponse();
    console.log('←', response);

    // 5. AUTH LOGIN
    await tlsSendCommand('AUTH LOGIN');
    response = await tlsReadResponse();
    console.log('←', response);

    // 6. Username (base64)
    const usernameB64 = btoa(smtpEmail);
    await tlsSendCommand(usernameB64);
    response = await tlsReadResponse();
    console.log('←', response);

    // 7. Password (base64)
    const passwordB64 = btoa(smtpPassword);
    await tlsSendCommand(passwordB64);
    response = await tlsReadResponse();
    console.log('←', response);

    if (!response.startsWith('235')) {
      throw new Error('Authentication failed');
    }

    // 8. MAIL FROM
    await tlsSendCommand(`MAIL FROM:<${smtpEmail}>`);
    response = await tlsReadResponse();
    console.log('←', response);

    // 9. RCPT TO
    await tlsSendCommand(`RCPT TO:<${to}>`);
    response = await tlsReadResponse();
    console.log('←', response);

    // 10. DATA
    await tlsSendCommand('DATA');
    response = await tlsReadResponse();
    console.log('←', response);

    // 11. Enviar email
    // Codificar subject en UTF-8 correctamente
    const subjectEncoded = new TextEncoder().encode(subject);
    const subjectBase64 = btoa(String.fromCharCode(...subjectEncoded));
    
    const emailContent = [
      `From: ${smtpEmail}`,
      `To: ${to}`,
      `Subject: =?UTF-8?B?${subjectBase64}?=`,
      'MIME-Version: 1.0',
      'Content-Type: text/html; charset=UTF-8',
      '',
      htmlBody,
      '.',
    ].join('\r\n');

    await tlsSendCommand(emailContent);
    response = await tlsReadResponse();
    console.log('←', response);

    // 12. QUIT
    await tlsSendCommand('QUIT');
    response = await tlsReadResponse();
    console.log('←', response);

    tlsConn.close();
    console.log('✅ Email sent successfully via Gmail SMTP');
  } catch (error) {
    try {
      conn.close();
    } catch (closeError) {
      // Ignorar error al cerrar conexión
    }
    console.error('❌ Gmail SMTP error:', error);
    throw new Error(`Gmail SMTP error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

Deno.serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    console.log('📬 Email hook triggered');

    // Validar credenciales
    if (!smtpEmail || !smtpPassword) {
      console.error('❌ Missing SMTP credentials');
      throw new Error('SMTP_EMAIL y SMTP_PASSWORD deben estar configurados');
    }

    const body = await req.text();
    console.log('📦 Raw body received');
    
    // Parsear el payload directamente sin verificación de webhook
    const payload = JSON.parse(body);
    console.log('📦 Payload parsed:', JSON.stringify(payload, null, 2));

    const { user, email_data } = payload;

    if (!user?.email) {
      throw new Error('No email found in payload');
    }

    if (!email_data?.token_hash) {
      throw new Error('No token_hash found in email_data');
    }

    if (!email_data?.token) {
      throw new Error('No token found in email_data');
    }
    
    // Usar el dominio de producción de Netlify
    const redirectTo = 'https://tecnoserviciosprueba.netlify.app/auth';

    let subject = '';
    let htmlBody = '';

    // Determinar tipo de email según email_action_type
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || 'https://oepzpbbgtfipsespipib.supabase.co';
    
    if (email_data.email_action_type === 'signup') {
      // Confirmación de email para nuevo registro
      const confirmLink = `${supabaseUrl}/auth/v1/verify?token=${email_data.token_hash}&type=signup&redirect_to=${encodeURIComponent(redirectTo)}`;
      subject = '✨ Confirma tu correo en TecnoServicios';
      htmlBody = getSignupConfirmationTemplate(confirmLink, email_data.token);
      console.log('📧 Sending signup confirmation email');
    } else if (email_data.email_action_type === 'magiclink') {
      // Magic link para inicio de sesión sin contraseña
      const magicLink = `${supabaseUrl}/auth/v1/verify?token=${email_data.token_hash}&type=magiclink&redirect_to=${encodeURIComponent(redirectTo)}`;
      subject = '🔐 Acceso Rápido a TecnoServicios';
      htmlBody = getMagicLinkTemplate(magicLink, email_data.token);
      console.log('📧 Sending magic link email');
    } else if (email_data.email_action_type === 'recovery') {
      // Recuperación de contraseña
      const resetLink = `${supabaseUrl}/auth/v1/verify?token=${email_data.token_hash}&type=recovery&redirect_to=${encodeURIComponent(redirectTo)}`;
      subject = '🔑 Recupera tu contraseña de TecnoServicios';
      htmlBody = getPasswordRecoveryTemplate(resetLink, email_data.token);
      console.log('📧 Sending password recovery email');
    } else {
      throw new Error(`Unknown email_action_type: ${email_data.email_action_type}`);
    }

    // Enviar email via Gmail SMTP
    await sendEmailSMTP(user.email, subject, htmlBody);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    console.error('❌ Error:', error);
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
