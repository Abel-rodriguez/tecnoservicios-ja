import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateCliente } from '@/hooks/useApi';
import { useI18n } from '@/contexts/I18nContext';

const schema = z.object({
  cli_nombre: z.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no debe exceder 100 caracteres')
    .refine((val) => !/\d/.test(val), 'El nombre no puede contener números'),
  cli_cedula: z.number()
    .positive('La cédula debe ser un número positivo')
    .int('La cédula debe ser un número entero')
    .min(1000000, 'La cédula debe tener al menos 7 dígitos')
    .max(99999999, 'La cédula no debe tener más de 8 dígitos'),
  cli_telefono: z.string()
    .min(11, 'El teléfono debe tener al menos 11 dígitos')
    .max(12, 'El teléfono no debe exceder 12 dígitos')
    .regex(/^[0-9+\-\s()]+$/, 'El teléfono solo puede contener números, espacios y símbolos +, -, ()'),
  cli_telefono2: z.string()
    .max(12, 'El teléfono no debe exceder 12 dígitos')
    .regex(/^[0-9+\-\s()]*$/, 'El teléfono solo puede contener números, espacios y símbolos +, -, ()')
    .optional()
    .nullable(),
});

type FormValues = z.infer<typeof schema>;

interface EditClientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client: {
    cliente_id: number;
    cli_nombre?: string;
    cli_cedula?: number;
    cli_telefono?: string;
    cli_telefono2?: string | null;
  } | null;
}

const EditClientModal: React.FC<EditClientModalProps> = ({ open, onOpenChange, client }) => {
  const { t } = useI18n();
  const updateMutation = useUpdateCliente();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      cli_nombre: client?.cli_nombre || '',
      cli_cedula: client?.cli_cedula || 0,
      cli_telefono: client?.cli_telefono || '',
      cli_telefono2: client?.cli_telefono2 || '',
    }
  });

  React.useEffect(() => {
    reset({
      cli_nombre: client?.cli_nombre || '',
      cli_cedula: client?.cli_cedula || 0,
      cli_telefono: client?.cli_telefono || '',
      cli_telefono2: client?.cli_telefono2 || '',
    });
  }, [client, reset]);

  const onSubmit = async (data: FormValues) => {
    if (!client) return;
    try {
      await updateMutation.mutateAsync({ id: client.cliente_id, ...data });
      onOpenChange(false);
    } catch (e) {
      // handled by hook toast
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.clients.editClient}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cli_nombre">{t.clients.fullName}</Label>
            <Input id="cli_nombre" {...register('cli_nombre')} />
            {errors.cli_nombre && <p className="text-sm text-destructive">{errors.cli_nombre.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cli_cedula">{t.clients.cedula}</Label>
            <Input 
              id="cli_cedula" 
              type="number" 
              {...register('cli_cedula', { valueAsNumber: true })} 
            />
            {errors.cli_cedula && <p className="text-sm text-destructive">{errors.cli_cedula.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cli_telefono">{t.clients.primaryPhone}</Label>
            <Input id="cli_telefono" {...register('cli_telefono')} />
            {errors.cli_telefono && <p className="text-sm text-destructive">{errors.cli_telefono.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cli_telefono2">{t.clients.secondaryPhone}</Label>
            <Input id="cli_telefono2" {...register('cli_telefono2')} />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" disabled={isSubmitting || updateMutation.isPending}>
              {t.common.update}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditClientModal;
