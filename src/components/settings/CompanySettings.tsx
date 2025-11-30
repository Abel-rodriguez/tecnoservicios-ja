
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Building } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { configuracionApi } from '@/api/apiClient';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/contexts/I18nContext';

// Schema for company form
const companyFormSchema = z.object({
  nombre_empresa: z.string().min(1, 'El nombre de la empresa es requerido'),
  nombre_sistema: z.string().optional(),
  ruc: z.string().optional(),
  direccion: z.string().optional(),
  telefono: z.string().optional(),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
});

type CompanyFormValues = z.infer<typeof companyFormSchema>;

const CompanySettings: React.FC = () => {
  const { toast } = useToast();
  const { t } = useI18n();
  const queryClient = useQueryClient();

  const companyForm = useForm<CompanyFormValues>({
    resolver: zodResolver(companyFormSchema),
    defaultValues: {
      nombre_empresa: 'Tecnoservicios J.A.',
      nombre_sistema: 'TecnoServicios',
      ruc: '',
      direccion: '',
      telefono: '',
      email: '',
    },
  });

  // Fetch company configuration
  const { data: configData, isLoading: configLoading } = useQuery({
    queryKey: ['systemConfig'],
    queryFn: configuracionApi.get,
    meta: {
      onSuccess: (data: any) => {
        companyForm.reset({
          nombre_empresa: data.nombre_empresa || 'Tecnoservicios J.A.',
          nombre_sistema: data.nombre_sistema || 'TecnoServicios',
          ruc: data.ruc || '',
          direccion: data.direccion || '',
          telefono: data.telefono || '',
          email: data.email || '',
        });
      }
    }
  });

  // Update company configuration
  const updateConfigMutation = useMutation({
    mutationFn: (data: CompanyFormValues) => configuracionApi.update(data),
    onSuccess: () => {
      toast({
        title: t.common.success,
        description: t.settings.companyInfoUpdated,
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

  const handleCompanySubmit = (data: CompanyFormValues) => {
    updateConfigMutation.mutate(data);
  };

  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 hover:shadow-lg transition-all duration-300">
      <CardHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
            <Building className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl md:text-2xl">{t.settings.companyInfo}</CardTitle>
            <CardDescription className="text-sm mt-1">
              {t.settings.updateBusinessData}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={companyForm.handleSubmit(handleCompanySubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-sm font-medium">{t.settings.companyName}</Label>
              <Input 
                id="companyName" 
                {...companyForm.register('nombre_empresa')} 
              />
              {companyForm.formState.errors.nombre_empresa && (
                <p className="text-sm text-red-500">{companyForm.formState.errors.nombre_empresa.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="systemName" className="text-sm font-medium">{t.settings.systemName}</Label>
              <Input 
                id="systemName" 
                placeholder={t.settings.systemNamePlaceholder}
                {...companyForm.register('nombre_sistema')} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="taxId" className="text-sm font-medium">{t.settings.taxId}</Label>
              <Input 
                id="taxId" 
                placeholder={t.settings.taxIdPlaceholder} 
                {...companyForm.register('ruc')}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm font-medium">{t.common.address}</Label>
            <Input 
              id="address" 
              placeholder={t.settings.fullAddressPlaceholder} 
              {...companyForm.register('direccion')}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">{t.common.phone}</Label>
              <Input 
                id="phone" 
                placeholder={t.settings.contactPhonePlaceholder} 
                {...companyForm.register('telefono')}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">{t.common.email}</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder={t.settings.companyEmailPlaceholder} 
                {...companyForm.register('email')}
              />
              {companyForm.formState.errors.email && (
                <p className="text-sm text-red-500">{companyForm.formState.errors.email.message}</p>
              )}
            </div>
          </div>
          
          <div className="pt-6">
            <Button 
              type="submit" 
              disabled={updateConfigMutation.isPending}
              className="w-full md:w-auto bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all"
            >
              {updateConfigMutation.isPending ? t.common.loading : t.settings.saveInfo}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CompanySettings;
