import { useMutation } from '@tanstack/react-query';
import { whatsappService } from '@/services/whatsappService';
import { toast } from 'sonner';
import { useI18n } from '@/contexts/I18nContext';

export interface RepairNotificationData {
  clientName: string;
  clientPhone: string;
  appliance: string;
  fault: string;
  ticketId: number;
  language?: string;
}

export interface StatusUpdateNotificationData {
  clientName: string;
  clientPhone: string;
  appliance: string;
  status: string;
  ticketId: number;
  language?: string;
}

export const useWhatsAppNotifications = () => {
  const { t, language } = useI18n();

  const sendRepairNotificationMutation = useMutation({
    mutationFn: async (data: RepairNotificationData) => {
      const message = whatsappService.formatRepairNotification(
        data.clientName,
        data.appliance,
        data.fault,
        data.ticketId,
        data.language || language
      );
      
      return await whatsappService.sendMessage(data.clientPhone, message);
    },
    onSuccess: (success) => {
      if (success) {
        toast.success(t.notifications.whatsappSent || 'WhatsApp notification sent successfully');
      } else {
        toast.error(t.notifications.whatsappFailed || 'Failed to send WhatsApp notification');
      }
    },
    onError: (error) => {
      console.error('Error sending WhatsApp notification:', error);
      toast.error(t.notifications.whatsappError || 'Error sending WhatsApp notification');
    },
  });

  const sendStatusUpdateMutation = useMutation({
    mutationFn: async (data: StatusUpdateNotificationData) => {
      const message = whatsappService.formatRepairStatusUpdate(
        data.clientName,
        data.appliance,
        data.status,
        data.ticketId,
        data.language || language
      );
      
      return await whatsappService.sendMessage(data.clientPhone, message);
    },
    onSuccess: (success) => {
      if (success) {
        toast.success(t.notifications.whatsappSent || 'WhatsApp status update sent successfully');
      } else {
        toast.error(t.notifications.whatsappFailed || 'Failed to send WhatsApp status update');
      }
    },
    onError: (error) => {
      console.error('Error sending WhatsApp status update:', error);
      toast.error(t.notifications.whatsappError || 'Error sending WhatsApp status update');
    },
  });

  const sendCompletedNotificationMutation = useMutation({
    mutationFn: async (data: { clientName: string; clientPhone: string; appliance: string; ticketId: number; language?: string }) => {
      const message = whatsappService.formatRepairCompletedNotification(
        data.clientName,
        data.appliance,
        data.ticketId,
        data.language || language
      );
      
      return await whatsappService.sendMessage(data.clientPhone, message);
    },
    onSuccess: (success) => {
      if (success) {
        toast.success(t.notifications.whatsappSent || 'WhatsApp completion notification sent successfully');
      } else {
        toast.error(t.notifications.whatsappFailed || 'Failed to send WhatsApp completion notification');
      }
    },
    onError: (error) => {
      console.error('Error sending WhatsApp completion notification:', error);
      toast.error(t.notifications.whatsappError || 'Error sending WhatsApp completion notification');
    },
  });

  return {
    sendRepairNotification: sendRepairNotificationMutation.mutate,
    sendStatusUpdate: sendStatusUpdateMutation.mutate,
    sendCompletedNotification: sendCompletedNotificationMutation.mutate,
    isLoading: sendRepairNotificationMutation.isPending || 
                sendStatusUpdateMutation.isPending || 
                sendCompletedNotificationMutation.isPending,
  };
};