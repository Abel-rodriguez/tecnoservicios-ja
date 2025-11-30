import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateElectrodomestico } from '@/hooks/useSimplifiedApi';
import { useI18n } from '@/contexts/I18nContext';

const schema = z.object({
  elec_nombre_obj: z.string().min(2, 'El nombre del equipo es requerido'),
  elec_falla: z.string().optional().nullable(),
  elec_ubicacion: z.string().optional().nullable(),
  modelo: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof schema>;

interface EditEquipmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  equipment: {
    elec_id: number;
    elec_nombre_obj?: string;
    elec_falla?: string | null;
    elec_ubicacion?: string | null;
    modelo?: string | null;
  } | null;
}

const EditEquipmentModal: React.FC<EditEquipmentModalProps> = ({ open, onOpenChange, equipment }) => {
  const { t } = useI18n();
  const updateMutation = useUpdateElectrodomestico();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      elec_nombre_obj: equipment?.elec_nombre_obj || '',
      elec_falla: equipment?.elec_falla || '',
      elec_ubicacion: equipment?.elec_ubicacion || '',
      modelo: equipment?.modelo || '',
    }
  });

  React.useEffect(() => {
    reset({
      elec_nombre_obj: equipment?.elec_nombre_obj || '',
      elec_falla: equipment?.elec_falla || '',
      elec_ubicacion: equipment?.elec_ubicacion || '',
      modelo: equipment?.modelo || '',
    });
  }, [equipment, reset]);

  const onSubmit = async (data: FormValues) => {
    if (!equipment) return;
    try {
      await updateMutation.mutateAsync({ 
        id: equipment.elec_id, 
        data
      });
      onOpenChange(false);
    } catch (e) {
      // handled by hook toast
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.equipment.editEquipment}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="elec_nombre_obj">{t.equipment.equipmentName}</Label>
            <Input id="elec_nombre_obj" {...register('elec_nombre_obj')} />
            {errors.elec_nombre_obj && <p className="text-sm text-destructive">{errors.elec_nombre_obj.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="modelo">{t.equipment.model}</Label>
            <Input id="modelo" {...register('modelo')} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="elec_ubicacion">{t.equipment.location}</Label>
            <Select 
              value={equipment?.elec_ubicacion || undefined} 
              onValueChange={(value) => {
                const event = { target: { name: 'elec_ubicacion', value } };
                register('elec_ubicacion').onChange(event);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder={t.forms.selectLocation || "Seleccionar ubicación"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Taller">{t.forms.workshop}</SelectItem>
                <SelectItem value="Almacén">{t.forms.warehouse}</SelectItem>
                <SelectItem value="Casa">{t.forms.home}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="elec_falla">{t.equipment.faultDescription}</Label>
            <Textarea 
              id="elec_falla" 
              {...register('elec_falla')}
              rows={3}
            />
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

export default EditEquipmentModal;
