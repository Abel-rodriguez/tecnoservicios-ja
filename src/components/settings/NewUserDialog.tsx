
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

export interface NewUserFormValues {
  username: string;
  email: string;
  password: string;
  nombre: string;
  apellido: string;
}

interface NewUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: NewUserFormValues) => void;
  isPending?: boolean;
}

const NewUserDialog: React.FC<NewUserDialogProps> = ({
  open,
  onOpenChange,
  onSubmit,
  isPending = false,
}) => {
  const { t } = useI18n();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<NewUserFormValues>();

  // Validación de nombres sin números
  const validateName = (value: string) => {
    if (/\d/.test(value)) {
      return t.settings.users.newUserDialog.nameCannotContainNumbers || 'El nombre no puede contener números';
    }
    return true;
  };

  const handleFormSubmit = (data: NewUserFormValues) => {
    console.log('Submitting user form:', data);
    onSubmit(data);
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      reset();
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.settings.users.newUserDialog.title}</DialogTitle>
          <DialogDescription>
            {t.settings.users.newUserDialog.description}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">{t.settings.users.newUserDialog.firstName} *</Label>
              <Input
                id="nombre"
                {...register('nombre', { 
                  required: t.settings.users.newUserDialog.firstNameRequired,
                  validate: validateName,
                  minLength: {
                    value: 2,
                    message: t.settings.users.newUserDialog.firstNameMinLength || 'El nombre debe tener al menos 2 caracteres'
                  }
                })}
                placeholder={t.settings.users.newUserDialog.firstNamePlaceholder}
              />
              {errors.nombre && (
                <p className="text-sm text-red-600">{errors.nombre.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="apellido">{t.settings.users.newUserDialog.lastName} *</Label>
              <Input
                id="apellido"
                {...register('apellido', { 
                  required: t.settings.users.newUserDialog.lastNameRequired,
                  validate: validateName,
                  minLength: {
                    value: 2,
                    message: t.settings.users.newUserDialog.lastNameMinLength || 'El apellido debe tener al menos 2 caracteres'
                  }
                })}
                placeholder={t.settings.users.newUserDialog.lastNamePlaceholder}
              />
              {errors.apellido && (
                <p className="text-sm text-red-600">{errors.apellido.message}</p>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="username">{t.settings.users.newUserDialog.username} *</Label>
            <Input
              id="username"
              {...register('username', { required: t.settings.users.newUserDialog.usernameRequired })}
              placeholder={t.settings.users.newUserDialog.usernamePlaceholder}
            />
            {errors.username && (
              <p className="text-sm text-red-600">{errors.username.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">{t.common.email} *</Label>
            <Input
              id="email"
              type="email"
              {...register('email', { 
                required: t.settings.users.newUserDialog.emailRequired,
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t.settings.users.newUserDialog.emailInvalid
                }
              })}
              placeholder={t.settings.users.newUserDialog.emailPlaceholder}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">{t.settings.users.newUserDialog.password} *</Label>
            <Input
              id="password"
              type="password"
              {...register('password', { 
                required: t.settings.users.newUserDialog.passwordRequired,
                minLength: {
                  value: 6,
                  message: t.settings.users.newUserDialog.passwordMinLength
                }
              })}
              placeholder={t.settings.users.newUserDialog.passwordPlaceholder}
            />
            {errors.password && (
              <p className="text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
            <p className="text-sm text-amber-800 dark:text-amber-200">
              <strong>{t.settings.users.newUserDialog.note}:</strong> {t.settings.users.newUserDialog.noteDescription}
            </p>
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              {t.common.cancel}
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t.settings.users.newUserDialog.creating}
                </>
              ) : (
                t.settings.users.newUserDialog.createUser
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewUserDialog;
