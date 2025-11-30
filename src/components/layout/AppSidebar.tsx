
import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Home,
  Users,
  Monitor,
  Ticket,
  Wrench,
  Truck,
  Package,
  BarChart3,
  Settings,
  LogOut,
  Building2,
  BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/components/auth/AuthProvider';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { useSidebar } from '@/components/ui/sidebar';
import MemoizedNavigation from './MemoizedNavigation';
import { useIsMobile } from '@/hooks/use-mobile';
import { useI18n } from '@/contexts/I18nContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';

export function AppSidebar() {
  const location = useLocation();
  const { logout, userProfile } = useAuth();
  const permissions = useOptimizedPermissions();
  const { state } = useSidebar();
  const isMobile = useIsMobile();
  const { t } = useI18n();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const { data: systemConfig } = useQuery({
    queryKey: ['systemConfig'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('configuracion_sistema')
        .select('nombre_sistema')
        .single();
      
      if (error) throw error;
      return data;
    },
    retry: 1,
  });

  const menuItems = useMemo(() => [
    {
      title: t.nav.dashboard,
      url: '/dashboard',
      icon: Home,
      show: true,
    },
    {
      title: t.nav.clients,
      url: '/clients',
      icon: Users,
      show: permissions.canViewClients,
    },
    {
      title: t.nav.equipment,
      url: '/equipment',
      icon: Monitor,
      show: permissions.canViewEquipment,
    },
    {
      title: t.nav.tickets,
      url: '/tickets',
      icon: Ticket,
      show: permissions.canViewTickets,
    },
    {
      title: t.nav.repairs,
      url: '/repairs',
      icon: Wrench,
      show: permissions.canViewRepairs,
    },
    {
      title: t.nav.deliveries,
      url: '/deliveries',
      icon: Truck,
      show: permissions.canViewDeliveries,
    },
    {
      title: t.nav.inventory,
      url: '/inventory',
      icon: Package,
      show: permissions.canViewInventory,
    },
    {
      title: t.nav.stats,
      url: '/stats',
      icon: BarChart3,
      show: permissions.canViewStats,
    },
    {
      title: t.nav.settings,
      url: '/settings',
      icon: Settings,
      show: permissions.canViewSettings,
    },
  ], [permissions, t]);

  const getRoleDisplayName = (rol?: string) => {
    switch (rol) {
      case 'admin': return t.settings.profile.roles.admin;
      case 'tecnico': return t.settings.profile.roles.technician;
      case 'recepcion': return t.settings.profile.roles.reception;
      default: return t.sidebar.user;
    }
  };

  const getInitials = (nombre?: string, apellido?: string) => {
    if (!nombre || !apellido) return 'U';
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
  };

  const isCollapsed = state === 'collapsed';

  const handleLogout = () => {
    setShowLogoutDialog(true);
  };

  const confirmLogout = () => {
    logout();
    setShowLogoutDialog(false);
  };

  return (
    <Sidebar 
      className="border-r border-border bg-card transition-all duration-300 ease-in-out"
      collapsible="icon"
    >
      <SidebarHeader className={`border-b border-border transition-all duration-300 ${
        isCollapsed ? 'p-2' : 'p-3 md:p-4'
      }`}>
        <div className={`flex items-center transition-all duration-300 ${
          isCollapsed ? 'justify-center' : 'space-x-2 md:space-x-3'
        }`}>
          <div className={`bg-primary rounded-lg flex items-center justify-center shadow-sm flex-shrink-0 transition-all duration-300 ${
            isCollapsed ? 'w-6 h-6 md:w-8 md:h-8' : 'w-8 h-8 md:w-10 md:h-10'
          }`}>
            <Building2 className={`text-primary-foreground transition-all duration-300 ${
              isCollapsed ? 'w-3 h-3 md:w-5 md:h-5' : 'w-4 h-4 md:w-6 md:h-6'
            }`} />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 transition-all duration-300 opacity-100">
              <h1 className="text-sm md:text-lg font-bold text-foreground truncate">
                {systemConfig?.nombre_sistema || t.sidebar.appName}
              </h1>
              <p className="text-xs text-muted-foreground truncate hidden md:block">{t.sidebar.appSubtitle}</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className={`transition-all duration-300 ${
        isCollapsed ? 'px-1 md:px-2 py-2 md:py-4' : 'px-2 md:px-3 py-2 md:py-4'
      }`}>
        <SidebarGroup>
          {!isCollapsed && (
            <SidebarGroupLabel className="text-muted-foreground font-medium px-2 md:px-3 mb-1 md:mb-2 transition-opacity duration-300 opacity-100 text-xs md:text-sm">
              {t.sidebar.mainNavigation}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <MemoizedNavigation menuItems={menuItems} isCollapsed={isCollapsed} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className={`border-t border-border transition-all duration-300 ${
        isCollapsed ? 'p-1 md:p-2' : 'p-2 md:p-4'
      }`}>
        <div className={`flex items-center mb-2 md:mb-3 transition-all duration-300 ${
          isCollapsed ? 'justify-center' : 'space-x-2 md:space-x-3'
        }`}>
          <Avatar className={`flex-shrink-0 transition-all duration-300 ${
            isCollapsed ? 'h-6 w-6 md:h-8 md:w-8' : 'h-8 w-8 md:h-10 md:w-10'
          }`}>
            <AvatarFallback className={`bg-primary text-primary-foreground font-semibold transition-all duration-300 ${
              isCollapsed ? 'text-xs' : 'text-xs md:text-sm'
            }`}>
              {getInitials(userProfile?.nombre, userProfile?.apellido)}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0 transition-opacity duration-300 opacity-100">
              <div className="text-xs md:text-sm font-medium text-foreground truncate">
                {userProfile?.nombre} {userProfile?.apellido}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {getRoleDisplayName(userProfile?.rol)}
              </div>
            </div>
          )}
        </div>
        <Button 
          variant="outline" 
          size={isCollapsed ? "sm" : "sm"}
          onClick={handleLogout}
          className={`w-full transition-all duration-300 bg-transparent border-border text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent hover:shadow-sm ${
            isCollapsed 
              ? 'h-6 md:h-8 px-0 justify-center text-xs' 
              : 'justify-start text-xs md:text-sm'
          }`}
          title={isCollapsed ? t.auth.logout : undefined}
        >
          <LogOut className={`transition-all duration-300 ${
            isCollapsed ? 'w-3 h-3 md:w-4 md:h-4' : 'w-3 h-3 md:w-4 md:h-4'
          }`} />
          {!isCollapsed && (
            <span className="ml-2 transition-opacity duration-300 opacity-100">
              {t.auth.logout}
            </span>
          )}
        </Button>
      </SidebarFooter>

      {/* Logout Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={confirmLogout}
        title={t.nav.confirmLogout || "¿Cerrar sesión?"}
        description={t.nav.confirmLogoutDescription || "¿Estás seguro que deseas cerrar sesión? Deberás iniciar sesión nuevamente para acceder al sistema."}
        isLoading={false}
        confirmText={t.auth.logout}
      />
    </Sidebar>
  );
}
