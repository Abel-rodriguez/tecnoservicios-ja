import { Webhook } from 'https://esm.sh/standardwebhooks@1.0.0'
import { Resend } from 'https://esm.sh/resend@2.0.0'

const resend = new Resend(Deno.env.get('RESEND_API_KEY') as string)
// Auth Hook secret debe estar hardcodeado, NO usar Deno.env.get()
const hookSecret = 'v1,whsec_7f0XYMuxjjLH+20L1WDGYzcgfOWgarYe2xJFzS15UziIxZLF9iKFRHn4SOl44cILBd5fexPDLayFX+2A'

function generatePasswordResetEmail(token: string, supabase_url: string, token_hash: string, email_action_type: string, redirect_to: string): string {
  const resetLink = `${supabase_url}/auth/v1/verify?token=${token_hash}&type=${email_action_type}&redirect_to=${encodeURIComponent(redirect_to)}`;
  
  return `
    <!DOCTYPE html>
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
            
            <p style="color: #666; font-size: 14px; margin: 20px 0 10px 0;">
              También puedes usar este código temporal:
            </p>
            
            <div style="background-color: #ffffff; border: 2px dashed #e0e0e0; border-radius: 8px; padding: 16px; margin-bottom: 20px; text-align: center;">
              <code style="color: #667eea; font-family: 'Courier New', monospace; font-size: 18px; font-weight: bold; letter-spacing: 2px;">
                ${token}
              </code>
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
    </html>
  `;
}

Deno.serve(async (req) => {
  console.log('🔐 Password reset function invoked');
  
  if (req.method !== 'POST') {
    console.log('❌ Method not allowed:', req.method);
    return new Response('not allowed', { status: 400 })
  }

  const payload = await req.text()
  const headers = Object.fromEntries(req.headers)
  
  console.log('📨 Received webhook request');
  
  const wh = new Webhook(hookSecret)
  try {
    const {
      user,
      email_data: { token, token_hash, redirect_to, email_action_type },
    } = wh.verify(payload, headers) as {
      user: {
        email: string
      }
      email_data: {
        token: string
        token_hash: string
        redirect_to: string
        email_action_type: string
        site_url: string
        token_new: string
        token_hash_new: string
      }
    }

    console.log('✅ Webhook verified for user:', user.email);
    console.log('📝 Email action type:', email_action_type);

    const html = generatePasswordResetEmail(
      token,
      Deno.env.get('SUPABASE_URL') ?? '',
      token_hash,
      email_action_type,
      redirect_to
    );

    console.log('🎨 Email template generated');

    const { data, error } = await resend.emails.send({
      from: 'TecnoServicios <onboarding@resend.dev>',
      to: [user.email],
      subject: '🔑 Recuperación de Contraseña - TecnoServicios',
      html,
    })
    
    if (error) {
      console.error('❌ Resend error:', error);
      throw error
    }

    console.log('✅ Email sent successfully:', data);
  } catch (error) {
    console.error('❌ Error in send-password-reset function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    const errorCode = (error as any)?.code || 500
    return new Response(
      JSON.stringify({
        error: {
          http_code: errorCode,
          message: errorMessage,
        },
      }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }

  const responseHeaders = new Headers()
  responseHeaders.set('Content-Type', 'application/json')
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: responseHeaders,
  })
})
