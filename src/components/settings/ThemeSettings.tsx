
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Palette } from 'lucide-react';
import { useThemeSettings } from '@/hooks/useThemeSettings';
import { ThemeSelector } from './ThemeSelector';
import { PaletteSelector } from './PaletteSelector';
import { useI18n } from '@/contexts/I18nContext';

const ThemeSettings: React.FC = () => {
  const { t } = useI18n();
  const {
    temas,
    paletas,
    temaSeleccionado,
    setTemaSeleccionado,
    paletaSeleccionada,
    setPaletaSeleccionada,
    saveThemeSettings,
    isLoading
  } = useThemeSettings();

  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 hover:shadow-lg transition-all duration-300">
      <CardHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
            <Palette className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">{t.settings.themeAndAppearance}</CardTitle>
            <CardDescription className="mt-1">
              {t.settings.customizeSystemAppearance}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <ThemeSelector 
            temas={temas} 
            selected={temaSeleccionado} 
            onSelect={setTemaSeleccionado} 
          />
          
          <Separator className="bg-primary/10" />
          
          <PaletteSelector 
            paletas={paletas} 
            selected={paletaSeleccionada} 
            onSelect={setPaletaSeleccionada} 
          />
          
          <div className="pt-4">
            <Button 
              onClick={saveThemeSettings} 
              disabled={isLoading}
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all"
            >
              {isLoading ? t.settings.themeSaving : t.settings.saveChanges}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThemeSettings;
