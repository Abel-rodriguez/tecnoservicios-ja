
import { useNotifications } from './useNotifications';
import { useAuth } from '@/components/auth/AuthProvider';

export const useSystemNotifications = () => {
  const { createNotification } = useNotifications();
  const { userProfile } = useAuth();

  const notifyRepairCreated = (clientName: string, repairId: number) => {
    if (userProfile?.usuario_id) {
      createNotification({
        usuario_id: userProfile.usuario_id,
        titulo: 'Nueva Reparación Creada',
        mensaje: `Se ha creado una nueva reparación para el cliente ${clientName} (ID: ${repairId})`,
        tipo: 'info'
      });
    }
  };

  const notifyRepairCompleted = (clientName: string, repairId: number) => {
    if (userProfile?.usuario_id) {
      createNotification({
        usuario_id: userProfile.usuario_id,
        titulo: 'Reparación Completada',
        mensaje: `La reparación para el cliente ${clientName} (ID: ${repairId}) ha sido completada`,
        tipo: 'success'
      });
    }
  };

  const notifyLowStock = (productName: string, currentStock: number) => {
    if (userProfile?.usuario_id) {
      createNotification({
        usuario_id: userProfile.usuario_id,
        titulo: 'Stock Bajo',
        mensaje: `El producto ${productName} tiene stock bajo (${currentStock} unidades)`,
        tipo: 'warning'
      });
    }
  };

  const notifyNewClient = (clientName: string) => {
    if (userProfile?.usuario_id) {
      createNotification({
        usuario_id: userProfile.usuario_id,
        titulo: 'Nuevo Cliente Registrado',
        mensaje: `Se ha registrado un nuevo cliente: ${clientName}`,
        tipo: 'info'
      });
    }
  };

  const notifySystemError = (errorMessage: string) => {
    if (userProfile?.usuario_id) {
      createNotification({
        usuario_id: userProfile.usuario_id,
        titulo: 'Error del Sistema',
        mensaje: errorMessage,
        tipo: 'error'
      });
    }
  };

  return {
    notifyRepairCreated,
    notifyRepairCompleted,
    notifyLowStock,
    notifyNewClient,
    notifySystemError,
  };
};
