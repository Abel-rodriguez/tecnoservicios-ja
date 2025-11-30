
import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, LogOut, Settings, Menu, PanelLeftClose, PanelLeftOpen, BookOpen } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '@/components/ui/sidebar';
import { useI18n } from '@/contexts/I18nContext';
import NotificationDropdown from '@/components/notifications/NotificationDropdown';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { useState } from 'react';

const Navbar = () => {
  const { userProfile, logout } = useAuth();
  const { t, isLoading } = useI18n();
  const navigate = useNavigate();
  const { toggleSidebar, state } = useSidebar();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  // Show loading state if i18n is still loading
  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="flex h-14 md:h-16 items-center px-2 sm:px-4 lg:px-6">
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-primary rounded-lg flex items-center justify-center">
              <Settings className="w-3 h-3 md:w-5 md:h-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
            <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              TecnoServicios
            </h1>
            </div>
          </div>
        </div>
      </header>
    );
  }

  const getInitials = (nombre?: string, apellido?: string) => {
    if (!nombre || !apellido) return 'U';
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
  };

  const getRoleBadgeColor = (rol?: string) => {
    switch (rol) {
      case 'admin':
        return 'bg-purple-500/20 text-purple-300 border border-purple-500/30';
      case 'tecnico':
        return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'recepcion':
        return 'bg-green-500/20 text-green-300 border border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

  const getRoleDisplayName = (rol?: string) => {
    switch (rol) {
      case 'admin': return 'Administrador';
      case 'tecnico': return 'Técnico';
      case 'recepcion': return 'Recepcionista';
      default: return 'Usuario';
    }
  };

  const handleLogout = () => {
    setShowLogoutDialog(true);
  };

  const confirmLogout = () => {
    logout();
    setShowLogoutDialog(false);
  };

  const isCollapsed = state === 'collapsed';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="flex h-14 md:h-16 items-center px-2 sm:px-4 lg:px-6">
        {/* Sidebar toggle button */}
        <Button
          variant="ghost"
          size="sm"
          className="mr-2 md:mr-3 hover:bg-accent h-8 w-8 md:h-9 md:w-9"
          onClick={toggleSidebar}
          title={isCollapsed ? "Expandir barra lateral" : "Colapsar barra lateral"}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="h-4 w-4 md:h-5 md:w-5" />
          ) : (
            <PanelLeftClose className="h-4 w-4 md:h-5 md:w-5" />
          )}
        </Button>

        {/* Logo and brand */}
        <div className="flex items-center space-x-2 md:space-x-3">
          <div className="w-6 h-6 md:w-8 md:h-8 bg-primary rounded-lg flex items-center justify-center">
            <Settings className="w-3 h-3 md:w-5 md:h-5 text-primary-foreground" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              TecnoServicios
            </h1>
          </div>
        </div>

        <div className="flex-1" />

        <div className="flex items-center space-x-1 md:space-x-3">
          {/* Notifications */}
          <NotificationDropdown />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 md:h-10 md:w-10 rounded-full hover:bg-accent">
                <Avatar className="h-8 w-8 md:h-10 md:w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-xs md:text-sm">
                    {getInitials(userProfile?.nombre, userProfile?.apellido)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 md:w-64" align="end" forceMount>
              <DropdownMenuLabel className="font-normal p-3 md:p-4">
                <div className="flex flex-col space-y-2">
                  <p className="text-sm font-medium leading-none truncate">
                    {userProfile?.nombre} {userProfile?.apellido}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {userProfile?.email}
                  </p>
                  <div className="pt-1">
                    <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(userProfile?.rol)}`}>
                      {getRoleDisplayName(userProfile?.rol)}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/settings?tab=profile')} className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>{t.nav.myProfile}</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/settings?tab=preferences')} className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                <span>{t.nav.configuration}</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/documentation')} className="cursor-pointer">
                <BookOpen className="mr-2 h-4 w-4" />
                <span>{t.nav.documentation}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                <span>{t.nav.logout}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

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
    </header>
  );
};

export default Navbar;
