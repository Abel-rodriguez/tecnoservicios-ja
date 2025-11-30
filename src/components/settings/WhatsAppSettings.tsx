import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { MessageCircle, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { configuracionApi } from '@/api/apiClient';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/contexts/I18nContext';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Schema for WhatsApp form
const whatsappFormSchema = z.object({
  whatsapp_enabled: z.boolean(),
  whatsapp_token: z.string().optional(),
  whatsapp_phone_id: z.string().optional(),
});

type WhatsAppFormValues = z.infer<typeof whatsappFormSchema>;

const WhatsAppSettings: React.FC = () => {
  const { toast } = useToast();
  const { t } = useI18n();
  const queryClient = useQueryClient();

  const whatsappForm = useForm<WhatsAppFormValues>({
    resolver: zodResolver(whatsappFormSchema),
    defaultValues: {
      whatsapp_enabled: false,
      whatsapp_token: '',
      whatsapp_phone_id: '',
    },
  });

  // Fetch WhatsApp configuration
  const { data: configData, isLoading: configLoading } = useQuery({
    queryKey: ['systemConfig'],
    queryFn: configuracionApi.get,
    meta: {
      onSuccess: (data: any) => {
        whatsappForm.reset({
          whatsapp_enabled: data.whatsapp_enabled || false,
          whatsapp_token: data.whatsapp_token || '',
          whatsapp_phone_id: data.whatsapp_phone_id || '',
        });
      }
    }
  });

  // Update WhatsApp configuration
  const updateConfigMutation = useMutation({
    mutationFn: (data: WhatsAppFormValues) => configuracionApi.update(data),
    onSuccess: () => {
      toast({
        title: t.common.success,
        description: t.settings.whatsappConfigUpdated || 'WhatsApp configuration updated successfully',
      });
      queryClient.invalidateQueries({ queryKey: ['systemConfig'] });
    },
    onError: () => {
      toast({
        title: t.common.error,
        description: t.messages.error.saveFailed,
        variant: 'destructive',
      });
    },
  });

  const handleWhatsAppSubmit = (data: WhatsAppFormValues) => {
    updateConfigMutation.mutate(data);
  };

  const watchEnabled = whatsappForm.watch('whatsapp_enabled');

  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 hover:shadow-lg transition-all duration-300">
      <CardHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/10">
            <MessageCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <CardTitle className="text-xl md:text-2xl">
              {t.settings.whatsappConfig || 'WhatsApp Configuration'}
            </CardTitle>
            <CardDescription className="text-sm mt-1">
              {t.settings.whatsappConfigDescription || 'Configure WhatsApp notifications for repair updates'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <Alert className="mb-6 border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:border-blue-800">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-900 dark:text-blue-200">
            {t.settings.whatsappRequirement || 'You need a WhatsApp Business API account to use this feature. Get your access token and phone number ID from the Meta Business dashboard.'}
          </AlertDescription>
        </Alert>

        <form onSubmit={whatsappForm.handleSubmit(handleWhatsAppSubmit)} className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base font-medium">
                {t.settings.enableWhatsApp || 'Enable WhatsApp Notifications'}
              </Label>
              <div className="text-sm text-muted-foreground">
                {t.settings.enableWhatsAppDescription || 'Send automatic notifications to clients via WhatsApp'}
              </div>
            </div>
            <Switch
              {...whatsappForm.register('whatsapp_enabled')}
              checked={watchEnabled}
              onCheckedChange={(checked) => whatsappForm.setValue('whatsapp_enabled', checked)}
            />
          </div>

          {watchEnabled && (
            <div className="space-y-4 pt-4 border-t">
              <div className="space-y-2">
                <Label htmlFor="whatsapp_token" className="text-sm font-medium">
                  {t.settings.whatsappToken || 'WhatsApp Access Token'}
                </Label>
                <Input
                  id="whatsapp_token"
                  type="password"
                  placeholder={t.settings.whatsappTokenPlaceholder || 'Enter your WhatsApp Business API access token'}
                  {...whatsappForm.register('whatsapp_token')}
                />
                <p className="text-xs text-muted-foreground">
                  {t.settings.whatsappTokenHelp || 'Get this from your Meta Business dashboard under WhatsApp API settings'}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp_phone_id" className="text-sm font-medium">
                  {t.settings.whatsappPhoneId || 'Phone Number ID'}
                </Label>
                <Input
                  id="whatsapp_phone_id"
                  placeholder={t.settings.whatsappPhoneIdPlaceholder || 'Enter your WhatsApp Business phone number ID'}
                  {...whatsappForm.register('whatsapp_phone_id')}
                />
                <p className="text-xs text-muted-foreground">
                  {t.settings.whatsappPhoneIdHelp || 'This is the ID of your WhatsApp Business phone number, not the actual phone number'}
                </p>
              </div>
            </div>
          )}

          <div className="pt-6">
            <Button
              type="submit"
              disabled={updateConfigMutation.isPending}
              className="w-full md:w-auto bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 transition-all"
            >
              {updateConfigMutation.isPending 
                ? t.common.loading 
                : (t.settings.saveConfig || 'Save Configuration')
              }
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default WhatsAppSettings;