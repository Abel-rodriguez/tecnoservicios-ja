
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tema } from '@/types/database';
import { Moon, Sun } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface ThemeSelectorProps {
  temas: Tema[];
  selected: number | null;
  onSelect: (value: number | null) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ temas, selected, onSelect }) => {
  const { t } = useI18n();
  
  const handleValueChange = (value: string) => {
    onSelect(parseInt(value, 10));
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="theme">{t.settings.theme}</Label>
      <div className="w-full max-w-[280px]">
        <Select
          value={selected?.toString() || ''}
          onValueChange={handleValueChange}
        >
          <SelectTrigger>
            <SelectValue placeholder={t.settings.selectTheme} />
          </SelectTrigger>
          <SelectContent>
            {temas.map((tema) => (
              <SelectItem 
                key={tema.tema_id} 
                value={tema.tema_id.toString()}
                className="flex items-center"
              >
                <div className="flex items-center">
                  {tema.tema_valor === 'light' ? 
                    <Sun className="mr-2 h-4 w-4" /> : 
                    <Moon className="mr-2 h-4 w-4" />
                  }
                  {tema.tema_nombre}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
