
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Globe, Save } from 'lucide-react';
import { useLanguageSettings } from '@/hooks/useLanguageSettings';
import { useI18n } from '@/contexts/I18nContext';

const LanguageSettings: React.FC = () => {
  const { t } = useI18n();
  const {
    idiomas,
    idiomaSeleccionado,
    setIdiomaSeleccionado,
    saveLanguageSettings,
    isLoading
  } = useLanguageSettings();

  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 hover:shadow-lg transition-all duration-300">
      <CardHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">{t.settings.languageConfig}</CardTitle>
            <CardDescription className="mt-1">
              {t.settings.selectLanguage}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="language" className="text-base font-medium">{t.settings.language}</Label>
            <div className="w-full max-w-sm">
              <Select 
                value={idiomaSeleccionado?.toString() || ''} 
                onValueChange={(value) => setIdiomaSeleccionado(parseInt(value))}
              >
                <SelectTrigger className="w-full border-primary/20 hover:border-primary/40 transition-colors">
                  <SelectValue placeholder={t.settings.selectLanguage} />
                </SelectTrigger>
                <SelectContent>
                  {idiomas.map((idioma) => (
                    <SelectItem 
                      key={idioma.idioma_id} 
                      value={idioma.idioma_id.toString()}
                      className="cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{idioma.idioma_nombre}</span>
                        <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                          {idioma.idioma_codigo.toUpperCase()}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="pt-4">
            <Button 
              onClick={saveLanguageSettings} 
              disabled={isLoading}
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all"
            >
              {isLoading ? (
                <>
                  <Save className="mr-2 h-4 w-4 animate-spin" />
                  {t.settings.saving}
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  {t.settings.saveConfiguration}
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LanguageSettings;
