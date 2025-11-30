import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { 
  User, 
  Settings as SettingsIcon, 
  Database,
  MessageCircle,
  Users,
  Shield,
  ChevronRight
} from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useAuth } from '@/components/auth/AuthProvider';
import { MobileUserProfile } from './settings/MobileUserProfile';
import { MobileUserPreferences } from './settings/MobileUserPreferences';
import { MobileOfflinePanel } from './settings/MobileOfflinePanel';
import { MobileWhatsAppSettings } from './settings/MobileWhatsAppSettings';
import { MobileUserManagement } from './settings/MobileUserManagement';
import { MobileAuditPanel } from './settings/MobileAuditPanel';

type SettingsSection = 
  | 'profile' 
  | 'preferences' 
  | 'offline' 
  | 'whatsapp' 
  | 'users' 
  | 'audit' 
  | null;

export const MobileSettingsMain: React.FC = () => {
  const { t } = useI18n();
  const { userProfile } = useAuth();
  const [activeSection, setActiveSection] = useState<SettingsSection>(null);

  const isAdmin = userProfile?.rol === 'admin';

  const menuItems = [
    {
      id: 'profile' as const,
      icon: User,
      title: t.nav.myProfile,
      description: 'Información personal',
      showForAll: true,
    },
    {
      id: 'preferences' as const,
      icon: SettingsIcon,
      title: t.settings.userPreferences,
      description: t.settings.theme + ' & ' + t.settings.language,
      showForAll: true,
    },
    {
      id: 'offline' as const,
      icon: Database,
      title: 'Offline',
      description: 'Gestión offline',
      showForAll: true,
    },
    {
      id: 'whatsapp' as const,
      icon: MessageCircle,
      title: t.settings.whatsappConfig,
      description: 'Configuración de WhatsApp',
      showForAll: false,
    },
    {
      id: 'users' as const,
      icon: Users,
      title: t.settings.users.userManagement,
      description: 'Gestión de usuarios',
      showForAll: false,
    },
    {
      id: 'audit' as const,
      icon: Shield,
      title: t.settings.audit.title,
      description: t.settings.audit.description,
      showForAll: false,
    },
  ];

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'profile':
        return <MobileUserProfile />;
      case 'preferences':
        return <MobileUserPreferences />;
      case 'offline':
        return <MobileOfflinePanel />;
      case 'whatsapp':
        return <MobileWhatsAppSettings />;
      case 'users':
        return <MobileUserManagement />;
      case 'audit':
        return <MobileAuditPanel />;
      default:
        return null;
    }
  };

  const getSectionTitle = () => {
    const item = menuItems.find(m => m.id === activeSection);
    return item?.title || t.settings.title;
  };

  return (
    <>
      <div className="space-y-4 p-4 pb-20">
        {/* Header */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl font-bold">{t.settings.title}</h1>
          <p className="text-sm text-muted-foreground">
            {t.settings.manageProfilePreferences}
          </p>
        </div>

        {/* User Profile Card */}
        <Card className="border-primary/20">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <CardTitle className="text-base truncate">
                  {userProfile?.nombre} {userProfile?.apellido}
                </CardTitle>
                <p className="text-xs text-muted-foreground truncate">
                  {userProfile?.email}
                </p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Settings Menu */}
        <Card>
          <CardContent className="p-2">
            {menuItems.map((item) => {
              if (!item.showForAll && !isAdmin) return null;
              
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className="w-full justify-between h-auto py-4 px-3"
                  onClick={() => setActiveSection(item.id)}
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0 ml-2" />
                </Button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Settings Sheet */}
      <Sheet open={activeSection !== null} onOpenChange={(open) => !open && setActiveSection(null)}>
        <SheetContent side="bottom" className="h-[90vh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{getSectionTitle()}</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            {renderSectionContent()}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};
