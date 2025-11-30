
import { useAuth } from '@/components/auth/AuthProvider';

export interface PermissionConfig {
  canViewClients: boolean;
  canEditClients: boolean;
  canDeleteClients: boolean;
  canViewEquipment: boolean;
  canEditEquipment: boolean;
  canDeleteEquipment: boolean;
  canViewTickets: boolean;
  canEditTickets: boolean;
  canDeleteTickets: boolean;
  canViewRepairs: boolean;
  canEditRepairs: boolean;
  canDeleteRepairs: boolean;
  canViewDeliveries: boolean;
  canEditDeliveries: boolean;
  canDeleteDeliveries: boolean;
  canViewInventory: boolean;
  canEditInventory: boolean;
  canDeleteInventory: boolean;
  canViewStats: boolean;
  canViewSettings: boolean;
  canEditSettings: boolean;
  canManageUsers: boolean;
  hasValidRole: boolean;
}

export const usePermissions = (): PermissionConfig => {
  const { userRole } = useAuth();

  const getPermissions = (): PermissionConfig => {
    const basePermissions: PermissionConfig = {
      canViewClients: false,
      canEditClients: false,
      canDeleteClients: false,
      canViewEquipment: false,
      canEditEquipment: false,
      canDeleteEquipment: false,
      canViewTickets: false,
      canEditTickets: false,
      canDeleteTickets: false,
      canViewRepairs: false,
      canEditRepairs: false,
      canDeleteRepairs: false,
      canViewDeliveries: false,
      canEditDeliveries: false,
      canDeleteDeliveries: false,
      canViewInventory: false,
      canEditInventory: false,
      canDeleteInventory: false,
      canViewStats: false,
      canViewSettings: false,
      canEditSettings: false,
      canManageUsers: false,
      hasValidRole: false,
    };

    // Si userRole es null, undefined o 'sin_rol', devolver permisos base
    if (!userRole || userRole === 'sin_rol') {
      console.log('Usuario sin rol válido, denegando todos los permisos');
      return basePermissions;
    }

    console.log('User role:', userRole);

    switch (userRole) {
      case 'admin':
        return {
          canViewClients: true,
          canEditClients: true,
          canDeleteClients: true,
          canViewEquipment: true,
          canEditEquipment: true,
          canDeleteEquipment: true,
          canViewTickets: true,
          canEditTickets: true,
          canDeleteTickets: true,
          canViewRepairs: true,
          canEditRepairs: true,
          canDeleteRepairs: true,
          canViewDeliveries: true,
          canEditDeliveries: true,
          canDeleteDeliveries: true,
          canViewInventory: true,
          canEditInventory: true,
          canDeleteInventory: true,
          canViewStats: true,
          canViewSettings: true,
          canEditSettings: true,
          canManageUsers: true,
          hasValidRole: true,
        };

      case 'tecnico':
        return {
          ...basePermissions,
          canViewClients: true,
          canEditClients: false,
          canViewEquipment: true,
          canEditEquipment: true,
          canViewTickets: true,
          canEditTickets: true,
          canViewRepairs: true,
          canEditRepairs: true,
          canViewDeliveries: true,
          canEditDeliveries: false, // Técnicos NO pueden hacer entregas
          canViewInventory: true,
          canEditInventory: true,
          canViewStats: true,
          canViewSettings: true,
          canEditSettings: false,
          hasValidRole: true,
        };

      case 'recepcion':
        return {
          ...basePermissions,
          canViewClients: true,
          canEditClients: true,
          canViewEquipment: true,
          canEditEquipment: true,
          canViewTickets: true,
          canEditTickets: true,
          canViewRepairs: true,
          canEditRepairs: false,
          canViewDeliveries: true,
          canEditDeliveries: true, // Recepcionistas SÍ pueden hacer entregas
          canViewInventory: true,
          canEditInventory: false,
          canViewStats: false,
          canViewSettings: true,
          canEditSettings: false,
          hasValidRole: true,
        };

      default:
        console.log('Rol desconocido o sin_rol:', userRole);
        return basePermissions;
    }
  };

  return getPermissions();
};
