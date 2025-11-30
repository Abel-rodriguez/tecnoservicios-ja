import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Mail, Loader2, Sparkles } from 'lucide-react';

interface MagicLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MagicLinkDialog = ({ open, onOpenChange }: MagicLinkDialogProps) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Por favor ingresa tu correo electrónico');
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth`,
        },
      });

      if (error) throw error;

      setEmailSent(true);
      toast.success('🔗 Enlace mágico enviado', {
        description: 'Revisa tu correo para acceder sin contraseña',
      });
    } catch (error: any) {
      console.error('Error sending magic link:', error);
      toast.error('Error al enviar enlace', {
        description: error.message || 'Intenta de nuevo más tarde',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setEmail('');
    setEmailSent(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md max-w-[90vw] mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl flex items-center gap-2 flex-wrap">
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
            <span className="break-words">{emailSent ? 'Enlace Enviado' : 'Acceso Sin Contraseña'}</span>
          </DialogTitle>
          <DialogDescription className="text-sm break-words">
            {emailSent
              ? 'Te hemos enviado un enlace mágico. Haz clic en él para iniciar sesión instantáneamente.'
              : 'Recibe un enlace mágico en tu correo para acceder sin necesidad de contraseña.'}
          </DialogDescription>
        </DialogHeader>

        {!emailSent ? (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="magic-email" className="text-sm">Correo Electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground flex-shrink-0" />
                <Input
                  id="magic-email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="pl-10 text-sm"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isLoading}
                className="flex-1 text-sm"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 text-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-3 w-3 sm:h-4 sm:w-4 animate-spin flex-shrink-0" />
                    <span className="truncate">Enviando...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">Enviar Enlace</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        ) : (
          <div className="pt-4">
            <Button onClick={handleClose} className="w-full text-sm">
              Entendido
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
