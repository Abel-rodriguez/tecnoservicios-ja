
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import ThemeSettings from './ThemeSettings';
import LanguageSettings from './LanguageSettings';
import { Palette, Globe } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

const UserPreferences: React.FC = () => {
  const { t } = useI18n();
  
  return (
    <div className="space-y-4 md:space-y-6">
      {/* Language Settings */}
      <LanguageSettings />
      
      <Separator className="my-6" />
      
      {/* Theme Settings */}
      <ThemeSettings />
    </div>
  );
};

export default UserPreferences;
