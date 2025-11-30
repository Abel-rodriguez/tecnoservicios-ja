import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Shield, KeyRound } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import ChangePasswordDialog from './ChangePasswordDialog';

const SecuritySettings: React.FC = () => {
  const { t } = useI18n();
  const [openChangePassword, setOpenChangePassword] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5" />
          <CardTitle className="text-lg md:text-xl">{t.settings.security.title}</CardTitle>
        </div>
        <CardDescription className="text-sm">
          {t.settings.security.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label className="text-base font-medium">{t.settings.security.twoFactorAuth}</Label>
            <div className="text-sm text-muted-foreground">
              {t.settings.security.addExtraLayer}
            </div>
          </div>
          <Switch disabled />
        </div>

        <div className="pt-4 space-y-3">
          <Button 
            onClick={() => setOpenChangePassword(true)}
            className="w-full md:w-auto"
          >
            <KeyRound className="mr-2 h-4 w-4" />
            {t.settings.security.changePassword}
          </Button>
        </div>
      </CardContent>

      <ChangePasswordDialog
        open={openChangePassword}
        onOpenChange={setOpenChangePassword}
      />
    </Card>
  );
};

export default SecuritySettings;
