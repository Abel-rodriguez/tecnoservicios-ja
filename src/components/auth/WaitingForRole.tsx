
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from './AuthProvider';

const WaitingForRole: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center">
            <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <CardTitle className="text-xl">Cuenta Pendiente de Activación</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="space-y-2">
            <p className="text-gray-600 dark:text-gray-300">
              Tu cuenta ha sido creada exitosamente, pero aún no tienes un rol asignado.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Un administrador debe asignarte los permisos correspondientes para que puedas acceder al sistema.
            </p>
          </div>
          
          <div className="pt-4 border-t">
            <p className="text-xs text-gray-400 mb-3">
              Por favor, contacta al administrador del sistema o espera a que se procese tu solicitud.
            </p>
            <Button 
              variant="outline" 
              onClick={logout}
              className="w-full"
            >
              <UserX className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WaitingForRole;
