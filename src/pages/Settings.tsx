import React from 'react';
import SettingsLayout from '@/components/settings/SettingsLayout';
import { MobileSettingsMain } from '@/components/mobile/MobileSettingsMain';
import { useIsMobile } from '@/hooks/use-mobile';

const Settings = () => {
  const isMobile = useIsMobile();
  
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background">
        <MobileSettingsMain />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <SettingsLayout />
    </div>
  );
};

export default Settings;
