
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Paleta } from '@/types/database';
import { Palette } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface PaletteSelectorProps {
  paletas: Paleta[];
  selected: number | null;
  onSelect: (value: number | null) => void;
}

export const PaletteSelector: React.FC<PaletteSelectorProps> = ({ paletas, selected, onSelect }) => {
  const { t } = useI18n();
  
  const handleValueChange = (value: string) => {
    onSelect(parseInt(value, 10));
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="colorScheme">{t.settings.colorPalette}</Label>
      <div className="w-full max-w-[280px]">
        <Select
          value={selected?.toString() || ''}
          onValueChange={handleValueChange}
        >
          <SelectTrigger>
            <SelectValue placeholder={t.settings.selectPalette} />
          </SelectTrigger>
          <SelectContent>
            {paletas.map((paleta) => (
              <SelectItem 
                key={paleta.paleta_id} 
                value={paleta.paleta_id.toString()}
              >
                <div className="flex items-center">
                  <Palette className="mr-2 h-4 w-4" style={{ color: paleta.paleta_primario }} />
                  <span>{paleta.paleta_nombre}</span>
                  <div className="ml-2 flex">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: paleta.paleta_primario }}></div>
                    <div className="h-3 w-3 rounded-full mx-1" style={{ backgroundColor: paleta.paleta_secundario }}></div>
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: paleta.paleta_acento }}></div>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
