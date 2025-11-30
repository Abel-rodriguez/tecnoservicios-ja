import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Save, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useI18n } from '@/contexts/I18nContext';

interface ApplianceLocationEditorProps {
  applianceId: number;
  currentLocation: string;
  onLocationUpdated: () => void;
}

export function ApplianceLocationEditor({ applianceId, currentLocation, onLocationUpdated }: ApplianceLocationEditorProps) {
  const { t } = useI18n();
  const [isEditing, setIsEditing] = useState(false);
  const [newLocation, setNewLocation] = useState(currentLocation);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('electrodomesticos')
        .update({ elec_ubicacion: newLocation })
        .eq('elec_id', applianceId);

      if (error) throw error;

      toast.success(t.tickets.locationUpdated);
      setIsEditing(false);
      onLocationUpdated();
    } catch (error) {
      console.error('Error updating location:', error);
      toast.error(t.tickets.errorUpdatingLocation);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setNewLocation(currentLocation);
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div className="flex items-center justify-between p-2 bg-muted/50 rounded border border-border">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-card-foreground">{currentLocation || t.common.notSpecified}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsEditing(true)}
          className="text-xs"
        >
          {t.tickets.editLocation}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 p-2 bg-muted/50 rounded border border-border">
      <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      <Select value={newLocation} onValueChange={setNewLocation}>
        <SelectTrigger className="h-8 text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Taller">{t.forms.workshop}</SelectItem>
          <SelectItem value="Almacén">{t.forms.warehouse}</SelectItem>
          <SelectItem value="Casa">{t.forms.home}</SelectItem>
        </SelectContent>
      </Select>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleSave}
        disabled={isSaving}
        className="h-8 w-8 p-0"
      >
        <Save className="w-4 h-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleCancel}
        disabled={isSaving}
        className="h-8 w-8 p-0"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}
