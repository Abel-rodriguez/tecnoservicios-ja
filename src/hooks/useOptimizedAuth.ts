import { useMemo } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';

export interface OptimizedPermissions {
  canViewClients: boolean;
  canEditClients: boolean;
  canViewEquipment: boolean;
  canEditEquipment: boolean;
  canViewTickets: boolean;
  canEditTickets: boolean;
  canViewRepairs: boolean;
  canEditRepairs: boolean;
  canViewDeliveries: boolean;
  canEditDeliveries: boolean;
  canViewInventory: boolean;
  canEditInventory: boolean;
  canViewStats: boolean;
  canViewSettings: boolean;
  canEditSettings: boolean;
  canManageUsers: boolean;
  canDeleteData: boolean;
  hasValidRole: boolean;
  isAdmin: boolean;
  isTecnico: boolean;
  isRecepcion: boolean;
}

// Optimized permissions hook with memoization
export const useOptimizedPermissions = (): OptimizedPermissions => {
  const { userRole } = useAuth();

  return useMemo((): OptimizedPermissions => {
    // Si no hay rol o es 'sin_rol', no tiene permisos válidos
    if (!userRole || userRole === 'sin_rol') {
      return {
        canViewClients: false,
        canEditClients: false,
        canViewEquipment: false,
        canEditEquipment: false,
        canViewTickets: false,
        canEditTickets: false,
        canViewRepairs: false,
        canEditRepairs: false,
        canViewDeliveries: false,
        canEditDeliveries: false,
        canViewInventory: false,
        canEditInventory: false,
        canViewStats: false,
        canViewSettings: false,
        canEditSettings: false,
        canManageUsers: false,
        canDeleteData: false,
        hasValidRole: false,
        isAdmin: false,
        isTecnico: false,
        isRecepcion: false,
      };
    }

    const isAdmin = userRole === 'admin';
    const isTecnico = userRole === 'tecnico';
    const isRecepcion = userRole === 'recepcion';

    return {
      canViewClients: true,
      canEditClients: isAdmin || isRecepcion,
      canViewEquipment: true,
      canEditEquipment: isAdmin || isTecnico || isRecepcion,
      canViewTickets: true,
      canEditTickets: isAdmin || isTecnico || isRecepcion,
      canViewRepairs: true,
      canEditRepairs: isAdmin || isTecnico,
      canViewDeliveries: true,
      canEditDeliveries: isAdmin || isRecepcion, // Solo admin y recepcion pueden hacer entregas
      canViewInventory: true,
      canEditInventory: isAdmin || isTecnico,
      canViewStats: isAdmin || isTecnico,
      canViewSettings: true,
      canEditSettings: isAdmin,
      canManageUsers: isAdmin,
      canDeleteData: isAdmin, // Solo admin puede eliminar datos
      hasValidRole: true,
      isAdmin,
      isTecnico,
      isRecepcion,
    };
  }, [userRole]);
};

// Hook optimizado para obtener información del usuario actual
export const useOptimizedUser = () => {
  const { userProfile, session, isLoading } = useAuth();

  return useMemo(() => ({
    user: userProfile,
    session,
    isLoading,
    isAuthenticated: !!session && !!userProfile,
    displayName: userProfile ? `${userProfile.nombre} ${userProfile.apellido}` : '',
    initials: userProfile ? `${userProfile.nombre.charAt(0)}${userProfile.apellido.charAt(0)}`.toUpperCase() : '',
  }), [userProfile, session, isLoading]);
};
