import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  User, 
  LogOut, 
  Settings, 
  Menu, 
  Bell,
  Building2,
  Home,
  Users,
  Monitor,
  Ticket,
  Wrench,
  Truck,
  Package,
  BarChart3,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useNavigate, useLocation } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import NotificationDropdown from '@/components/notifications/NotificationDropdown';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';

const MobileNavbar: React.FC = () => {
  const { userProfile, logout } = useAuth();
  const { t, isLoading } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const permissions = useOptimizedPermissions();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  // Show loading state if i18n is still loading
  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="flex h-14 items-center px-4 justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-lg font-bold">TecnoServicios</h1>
          </div>
        </div>
      </header>
    );
  }

  const getInitials = (nombre?: string, apellido?: string) => {
    if (!nombre || !apellido) return 'U';
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
  };

  const getRoleDisplayName = (rol?: string) => {
    switch (rol) {
      case 'admin': return t.settings.profile.roles.admin;
      case 'tecnico': return t.settings.profile.roles.technician;
      case 'recepcion': return t.settings.profile.roles.reception;
      default: return t.sidebar.user;
    }
  };

  const menuItems = [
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
    {
      title: t.nav.documentation,
      url: '/documentation',
      icon: BookOpen,
      show: true,
    },
  ].filter(item => item.show);

  const handleNavigation = (url: string) => {
    navigate(url);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    setShowLogoutDialog(true);
    setIsMenuOpen(false);
  };

  const confirmLogout = () => {
    logout();
    setShowLogoutDialog(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="flex h-12 items-center px-2 justify-between">
        {/* Menu Button */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-accent h-9 w-9"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0 flex flex-col h-full">
            <SheetHeader className="border-b border-border p-3 flex-shrink-0">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <SheetTitle className="text-base font-bold truncate">{t.sidebar.appName}</SheetTitle>
                  <p className="text-xs text-muted-foreground truncate">{t.sidebar.appSubtitle}</p>
                </div>
              </div>
            </SheetHeader>
            
            {/* User Info */}
            <div className="p-3 border-b border-border flex-shrink-0">
              <div className="flex items-center space-x-2">
                <Avatar className="h-9 w-9 flex-shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-xs">
                    {getInitials(userProfile?.nombre, userProfile?.apellido)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {userProfile?.nombre} {userProfile?.apellido}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {getRoleDisplayName(userProfile?.rol)}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <div className="flex-1 overflow-y-auto py-2 min-h-0">
              <nav className="space-y-1 px-3 pb-2">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.url;
                  const Icon = item.icon;
                  
                  return (
                    <button
                      key={item.title}
                      onClick={() => handleNavigation(item.url)}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-accent'
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium text-sm">{item.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-border p-3 flex-shrink-0">
              <Button
                variant="outline"
                className="w-full justify-start h-9"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="text-sm">{t.auth.logout}</span>
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo and brand */}
        <div className="flex items-center space-x-2 flex-1 justify-center mr-10">
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
            <Building2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <h1 className="text-base font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            TecnoServicios
          </h1>
        </div>

        {/* Right actions */}
        <div className="flex items-center space-x-0.5">
          {/* Notifications */}
          <NotificationDropdown />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full hover:bg-accent p-0">
                <Avatar className="h-8 w-8 border border-primary/20">
                  <AvatarFallback className="bg-primary text-primary-foreground font-bold text-xs">
                    {getInitials(userProfile?.nombre, userProfile?.apellido)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-72" align="end" forceMount>
              <DropdownMenuLabel className="font-normal p-4">
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary text-primary-foreground font-bold text-base">
                        {getInitials(userProfile?.nombre, userProfile?.apellido)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold leading-none truncate">
                        {userProfile?.nombre} {userProfile?.apellido}
                      </p>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {userProfile?.email}
                      </p>
                    </div>
                  </div>
                  <div className="pt-1">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {getRoleDisplayName(userProfile?.rol)}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/settings')} className="cursor-pointer py-3">
                <User className="mr-3 h-5 w-5" />
                <span className="text-sm font-medium">{t.nav.myProfile}</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/settings')} className="cursor-pointer py-3">
                <Settings className="mr-3 h-5 w-5" />
                <span className="text-sm font-medium">{t.nav.configuration}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive py-3">
                <LogOut className="mr-3 h-5 w-5" />
                <span className="text-sm font-medium">{t.nav.logout}</span>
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

export { MobileNavbar };