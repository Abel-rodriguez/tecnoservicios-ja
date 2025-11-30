import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  User, 
  Bell, 
  Palette, 
  Globe, 
  Shield, 
  ChevronRight,
  Settings as SettingsIcon,
  Moon,
  Sun,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useHapticFeedback } from '@/hooks/useMobileGestures';
import { useAuth } from '@/components/auth/AuthProvider';
import { useTheme } from 'next-themes';

interface MobileSettingsProps {
  onNavigate?: (section: string) => void;
}

export const MobileSettings: React.FC<MobileSettingsProps> = ({
  onNavigate,
}) => {
  const { t, language, setLanguage } = useI18n();
  const { lightImpact } = useHapticFeedback();
  const { userProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(true);

  const handleAction = (action: () => void) => {
    lightImpact();
    action();
  };

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
  ];

  return (
    <div className="space-y-4 p-4">
      {/* Perfil del usuario */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg truncate">
                {userProfile?.nombre} {userProfile?.apellido}
              </CardTitle>
              <p className="text-sm text-muted-foreground truncate">
                {userProfile?.email}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={() => handleAction(() => onNavigate?.('profile'))}
          >
            <span>Editar perfil</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Apariencia */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Palette className="w-5 h-5" />
            <span>Apariencia</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="text-sm">Modo oscuro</span>
            </div>
            <Switch
              checked={theme === 'dark'}
              onCheckedChange={(checked) => {
                handleAction(() => setTheme(checked ? 'dark' : 'light'));
              }}
            />
          </div>
          
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={() => handleAction(() => onNavigate?.('theme'))}
          >
            <span>Personalizar tema</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Idioma */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="w-5 h-5" />
            <span>Idioma</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? 'default' : 'outline'}
                size="sm"
                className="justify-start"
                onClick={() => handleAction(() => setLanguage(lang.code as any))}
              >
                <span className="mr-2">{lang.flag}</span>
                <span className="text-xs">{lang.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notificaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Notificaciones</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span className="text-sm">Notificaciones push</span>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={(checked) => {
                handleAction(() => setNotifications(checked));
              }}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {sounds ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="text-sm">Sonidos</span>
            </div>
            <Switch
              checked={sounds}
              onCheckedChange={(checked) => {
                handleAction(() => setSounds(checked));
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Configuración avanzada */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <SettingsIcon className="w-5 h-5" />
            <span>Configuración avanzada</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-between h-auto py-3"
            onClick={() => handleAction(() => onNavigate?.('security'))}
          >
            <div className="flex items-center space-x-3">
              <Shield className="w-4 h-4" />
              <div className="text-left">
                <p className="text-sm font-medium">Seguridad</p>
                <p className="text-xs text-muted-foreground">Configuración de seguridad y privacidad</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-between h-auto py-3"
            onClick={() => handleAction(() => onNavigate?.('company'))}
          >
            <div className="flex items-center space-x-3">
              <SettingsIcon className="w-4 h-4" />
              <div className="text-left">
                <p className="text-sm font-medium">Empresa</p>
                <p className="text-xs text-muted-foreground">Configuración de la empresa</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};