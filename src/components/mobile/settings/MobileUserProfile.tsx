import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Mail, Lock } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useAuth } from '@/components/auth/AuthProvider';
import ChangePasswordDialog from '@/components/settings/ChangePasswordDialog';

export const MobileUserProfile: React.FC = () => {
  const { t } = useI18n();
  const { userProfile } = useAuth();
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl">
                {userProfile?.nombre} {userProfile?.apellido}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {userProfile?.rol}
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t.nav.myProfile}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Nombre</Label>
            <Input value={userProfile?.nombre || ''} disabled />
          </div>
          
          <div className="space-y-2">
            <Label>Apellido</Label>
            <Input value={userProfile?.apellido || ''} disabled />
          </div>
          
          <div className="space-y-2">
            <Label className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </Label>
            <Input value={userProfile?.email || ''} disabled />
          </div>
          
          <div className="space-y-2">
            <Label>Usuario</Label>
            <Input value={userProfile?.username || ''} disabled />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Lock className="w-5 h-5" />
            <span>{t.settings.security.title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => setIsPasswordDialogOpen(true)}
          >
            {t.settings.security.changePassword}
          </Button>
          <ChangePasswordDialog 
            open={isPasswordDialogOpen}
            onOpenChange={setIsPasswordDialogOpen}
          />
        </CardContent>
      </Card>
    </div>
  );
};
