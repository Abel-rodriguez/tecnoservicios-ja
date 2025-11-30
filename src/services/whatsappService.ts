import { supabase } from '@/integrations/supabase/client';

export interface WhatsAppConfig {
  token: string;
  phoneId: string;
  enabled: boolean;
}

export interface WhatsAppMessage {
  to: string;
  type: 'text';
  text: {
    body: string;
  };
}

class WhatsAppService {
  private config: WhatsAppConfig | null = null;

  async loadConfig(): Promise<WhatsAppConfig | null> {
    try {
      const { data, error } = await supabase
        .from('configuracion_sistema')
        .select('whatsapp_token, whatsapp_phone_id, whatsapp_enabled')
        .single();

      if (error || !data) {
        console.error('Error loading WhatsApp config:', error);
        return null;
      }

      this.config = {
        token: data.whatsapp_token,
        phoneId: data.whatsapp_phone_id,
        enabled: data.whatsapp_enabled,
      };

      return this.config;
    } catch (error) {
      console.error('Error loading WhatsApp config:', error);
      return null;
    }
  }

  async sendMessage(phoneNumber: string, message: string): Promise<boolean> {
    try {
      if (!this.config) {
        await this.loadConfig();
      }

      if (!this.config || !this.config.enabled || !this.config.token || !this.config.phoneId) {
        console.warn('WhatsApp is not properly configured');
        return false;
      }

      // Limpiar número de teléfono (remover espacios y caracteres especiales)
      const cleanPhone = phoneNumber.replace(/\D/g, '');
      
      // Meta WhatsApp Business API
      const response = await fetch(`https://graph.facebook.com/v18.0/${this.config.phoneId}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.config.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: cleanPhone,
          type: 'text',
          text: {
            body: message,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('WhatsApp API Error:', errorData);
        return false;
      }

      const result = await response.json();
      console.log('WhatsApp message sent successfully:', result);
      return true;
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      return false;
    }
  }

  formatRepairNotification(clientName: string, appliance: string, fault: string, ticketId: number, language: string = 'es'): string {
    const messages = {
      es: `🔧 *Tecnoservicios J.A.*\n\nHola ${clientName},\n\nHemos recibido tu ${appliance} para reparación.\n\n📝 *Problema reportado:* ${fault}\n🎫 *Ticket #:* ${ticketId}\n\nTe notificaremos sobre el progreso de la reparación.\n\n¡Gracias por confiar en nosotros!`,
      en: `🔧 *Tecnoservicios J.A.*\n\nHello ${clientName},\n\nWe have received your ${appliance} for repair.\n\n📝 *Reported issue:* ${fault}\n🎫 *Ticket #:* ${ticketId}\n\nWe will notify you about the repair progress.\n\nThank you for trusting us!`,
      pt: `🔧 *Tecnoservicios J.A.*\n\nOlá ${clientName},\n\nRecebemos seu ${appliance} para reparo.\n\n📝 *Problema reportado:* ${fault}\n🎫 *Ticket #:* ${ticketId}\n\nVamos notificá-lo sobre o progresso do reparo.\n\nObrigado por confiar em nós!`,
      fr: `🔧 *Tecnoservicios J.A.*\n\nBonjour ${clientName},\n\nNous avons reçu votre ${appliance} pour réparation.\n\n📝 *Problème signalé:* ${fault}\n🎫 *Ticket #:* ${ticketId}\n\nNous vous informerons de l'avancement de la réparation.\n\nMerci de nous faire confiance!`
    };
    return messages[language as keyof typeof messages] || messages.es;
  }

  formatRepairStatusUpdate(clientName: string, appliance: string, status: string, ticketId: number, language: string = 'es'): string {
    const messages = {
      es: `🔧 *Tecnoservicios J.A.*\n\nHola ${clientName},\n\nActualización de tu ${appliance}:\n\n📋 *Estado:* ${status}\n🎫 *Ticket #:* ${ticketId}\n\nTe mantendremos informado sobre cualquier cambio.\n\n¡Gracias por tu paciencia!`,
      en: `🔧 *Tecnoservicios J.A.*\n\nHello ${clientName},\n\nUpdate on your ${appliance}:\n\n📋 *Status:* ${status}\n🎫 *Ticket #:* ${ticketId}\n\nWe will keep you informed of any changes.\n\nThank you for your patience!`,
      pt: `🔧 *Tecnoservicios J.A.*\n\nOlá ${clientName},\n\nAtualização do seu ${appliance}:\n\n📋 *Status:* ${status}\n🎫 *Ticket #:* ${ticketId}\n\nVamos mantê-lo informado sobre quaisquer mudanças.\n\nObrigado pela sua paciência!`,
      fr: `🔧 *Tecnoservicios J.A.*\n\nBonjour ${clientName},\n\nMise à jour de votre ${appliance}:\n\n📋 *Statut:* ${status}\n🎫 *Ticket #:* ${ticketId}\n\nNous vous tiendrons informé de tout changement.\n\nMerci pour votre patience!`
    };
    return messages[language as keyof typeof messages] || messages.es;
  }

  formatRepairCompletedNotification(clientName: string, appliance: string, ticketId: number, language: string = 'es'): string {
    const messages = {
      es: `✅ *Tecnoservicios J.A.*\n\nHola ${clientName},\n\n¡Buenas noticias! Tu ${appliance} está listo.\n\n🎫 *Ticket #:* ${ticketId}\n📞 Contáctanos para coordinar la entrega.\n\n¡Gracias por elegirnos!`,
      en: `✅ *Tecnoservicios J.A.*\n\nHello ${clientName},\n\nGood news! Your ${appliance} is ready.\n\n🎫 *Ticket #:* ${ticketId}\n📞 Contact us to arrange delivery.\n\nThank you for choosing us!`,
      pt: `✅ *Tecnoservicios J.A.*\n\nOlá ${clientName},\n\nBoas notícias! Seu ${appliance} está pronto.\n\n🎫 *Ticket #:* ${ticketId}\n📞 Entre em contato conosco para coordenar a entrega.\n\nObrigado por nos escolher!`,
      fr: `✅ *Tecnoservicios J.A.*\n\nBonjour ${clientName},\n\nBonne nouvelle! Votre ${appliance} est prêt.\n\n🎫 *Ticket #:* ${ticketId}\n📞 Contactez-nous pour organiser la livraison.\n\nMerci de nous avoir choisis!`
    };
    return messages[language as keyof typeof messages] || messages.es;
  }
}

export const whatsappService = new WhatsAppService();