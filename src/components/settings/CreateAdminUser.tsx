
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { UserPlus, Loader2, CheckCircle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

const CreateAdminUser: React.FC = () => {
  const { toast } = useToast();
  const { t } = useI18n();
  const [isCreating, setIsCreating] = useState(false);
  const [adminCreated, setAdminCreated] = useState(false);

  const createAdminUser = async () => {
    setIsCreating(true);
    
    try {
      console.log('Intentando crear usuario admin...');
      
      // Primero intentar registrar el usuario normalmente
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: 'admin@tecnoservicios.com',
        password: 'Admin123!',
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            username: 'admin_ja',
            nombre: 'Juan',
            apellido: 'Administrador',
            rol: 'admin'
          }
        }
      });

      if (signUpError) {
        console.error('Error en signUp:', signUpError);
        
        if (signUpError.message.includes('already registered')) {
          toast({
            title: t.settings.userExists,
            description: t.settings.userExistsDescription,
          });
          setAdminCreated(true);
          return;
        }
        
        throw signUpError;
      }

      console.log('Usuario admin creado:', signUpData);
      setAdminCreated(true);
      
      toast({
        title: t.settings.adminUserCreated,
        description: t.settings.adminUserCreatedSuccess,
      });

    } catch (error: any) {
      console.error('Error creando admin:', error);
      toast({
        title: t.common.error,
        description: error.message || t.settings.errorCreatingAdmin,
        variant: 'destructive',
      });
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <UserPlus className="w-5 h-5 mr-2" />
          {t.settings.createAdminUser}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {adminCreated ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                <div>
                  <p className="text-sm font-medium text-green-800">
                    {t.settings.adminUserReady}
                  </p>
                  <p className="text-sm text-green-700 mt-1">
                    <strong>{t.common.email}:</strong> admin@tecnoservicios.com<br />
                    <strong>{t.auth.password}:</strong> Admin123!
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <strong>{t.settings.willCreate}:</strong><br />
                  {t.common.email}: admin@tecnoservicios.com<br />
                  {t.auth.password}: Admin123!<br />
                  {t.settings.role}: {t.settings.administrator}
                </p>
              </div>
              
              <Button 
                onClick={createAdminUser}
                disabled={isCreating}
                className="w-full"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {t.settings.creatingAdmin}
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 mr-2" />
                    {t.settings.createAdminUser}
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CreateAdminUser;
