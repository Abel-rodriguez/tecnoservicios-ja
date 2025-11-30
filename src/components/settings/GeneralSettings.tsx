
import React from 'react';
import { Separator } from '@/components/ui/separator';
import UserProfile from './UserProfile';
import LanguageSettings from './LanguageSettings';
import SecuritySettings from './SecuritySettings';

const GeneralSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <UserProfile />
      
      <Separator />
      
      <SecuritySettings />
      
      <Separator />
      
      <LanguageSettings />
    </div>
  );
};

export default GeneralSettings;
