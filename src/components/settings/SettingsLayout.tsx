
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/components/auth/AuthProvider';
import UserProfile from './UserProfile';
import UserPreferences from './UserPreferences';
import UserManagement from './UserManagement';
import CompanySettings from './CompanySettings';
import WhatsAppSettings from './WhatsAppSettings';
import { OfflinePanel } from './OfflinePanel';
import AuditPanelOptimized from './AuditPanelOptimized';
import { User, Settings, Users, MessageCircle, Database, Shield } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useSearchParams } from 'react-router-dom';

const SettingsLayout: React.FC = () => {
  const { userProfile } = useAuth();
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabFromUrl || 'profile');

  // Update active tab when URL changes
  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  // Update URL when tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setSearchParams({ tab: value });
  };

  const isAdmin = userProfile?.rol === 'admin';

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      {/* Header with gradient */}
      <div className="flex flex-col space-y-3 p-6 rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          {t.settings.title}
        </h1>
        <p className="text-base md:text-lg text-muted-foreground">
          {t.settings.manageProfilePreferences}
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
        <TabsList className={`grid w-full ${isAdmin ? 'grid-cols-6' : 'grid-cols-3'} h-auto p-1.5 bg-muted/50 backdrop-blur-sm`}>
          <TabsTrigger 
            value="profile" 
            className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm py-2.5 px-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-primary/80 transition-all duration-200"
          >
            <User className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
            <span className="truncate">{t.nav.myProfile}</span>
          </TabsTrigger>
          <TabsTrigger 
            value="preferences" 
            className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm py-2.5 px-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-primary/80 transition-all duration-200"
          >
            <Settings className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
            <span className="truncate">{t.settings.userPreferences}</span>
          </TabsTrigger>
          <TabsTrigger 
            value="offline" 
            className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm py-2.5 px-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-primary/80 transition-all duration-200"
          >
            <Database className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
            <span className="truncate">Offline</span>
          </TabsTrigger>
          {isAdmin && (
            <>
              <TabsTrigger
                value="whatsapp" 
                className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm py-2.5 px-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-primary/80 transition-all duration-200"
              >
                <MessageCircle className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span className="truncate">{t.settings.whatsappConfig}</span>
              </TabsTrigger>
              <TabsTrigger 
                value="users" 
                className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm py-2.5 px-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-primary/80 transition-all duration-200"
              >
                <Users className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span className="truncate">{t.settings.users.userManagement}</span>
              </TabsTrigger>
              <TabsTrigger 
                value="audit" 
                className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm py-2.5 px-2 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-primary/80 transition-all duration-200"
              >
                <Shield className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span className="truncate">{t.settings.audit.title}</span>
              </TabsTrigger>
            </>
          )}
        </TabsList>

        <TabsContent value="profile" className="space-y-6 animate-in slide-in-from-right duration-300">
          <UserProfile />
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6 animate-in slide-in-from-right duration-300">
          <UserPreferences />
        </TabsContent>

        <TabsContent value="offline" className="space-y-6 animate-in slide-in-from-right duration-300">
          <OfflinePanel />
        </TabsContent>

        {isAdmin && (
          <>
            <TabsContent value="whatsapp" className="space-y-6 animate-in slide-in-from-right duration-300">
              <WhatsAppSettings />
            </TabsContent>

            <TabsContent value="users" className="space-y-6 animate-in slide-in-from-right duration-300">
              <UserManagement />
            </TabsContent>

            <TabsContent value="audit" className="space-y-6 animate-in slide-in-from-right duration-300">
              <AuditPanelOptimized />
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
};

export default SettingsLayout;
