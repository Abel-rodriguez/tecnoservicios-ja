
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Wrench, Search } from 'lucide-react';
import { 
  useAddElectrodomesticoToTicketSupabase, 
  useRemoveElectrodomesticoFromTicketSupabase 
} from '@/hooks/useTicketsSupabase';

interface TicketApplianceManagerSupabaseProps {
  ticketId: number;
  currentAppliances: any[];
  availableAppliances: any[];
  onUpdate?: () => void;
}

export const TicketApplianceManagerSupabase: React.FC<TicketApplianceManagerSupabaseProps> = ({
  ticketId,
  currentAppliances,
  availableAppliances,
  onUpdate
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const addMutation = useAddElectrodomesticoToTicketSupabase();
  const removeMutation = useRemoveElectrodomesticoFromTicketSupabase();

  const filteredAvailable = availableAppliances.filter(appliance => 
    !currentAppliances.some(current => current.elec_id === appliance.elec_id) &&
    appliance.elec_nombre_obj.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = async (elecId: number) => {
    try {
      await addMutation.mutateAsync({ ticketId, elecId });
      onUpdate?.();
    } catch (error) {
      console.error('Error adding appliance:', error);
    }
  };

  const handleRemove = async (elecId: number) => {
    try {
      await removeMutation.mutateAsync({ ticketId, elecId });
      onUpdate?.();
    } catch (error) {
      console.error('Error removing appliance:', error);
    }
  };

  return (
    <div className="space-y-4">
      {/* Current Appliances */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            Electrodomésticos en este Ticket ({currentAppliances.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentAppliances.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentAppliances.map((appliance) => (
                <div key={appliance.elec_id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{appliance.elec_nombre_obj}</p>
                    {appliance.modelo && (
                      <p className="text-sm text-muted-foreground">Modelo: {appliance.modelo}</p>
                    )}
                    {appliance.elec_ubicacion && (
                      <Badge variant="secondary" className="text-xs mt-1">
                        {appliance.elec_ubicacion}
                      </Badge>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRemove(appliance.elec_id)}
                    disabled={removeMutation.isPending}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4">
              No hay electrodomésticos asociados a este ticket
            </p>
          )}
        </CardContent>
      </Card>

      {/* Available Appliances */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Agregar Electrodomésticos Disponibles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar electrodomésticos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {filteredAvailable.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
              {filteredAvailable.map((appliance) => (
                <div key={appliance.elec_id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{appliance.elec_nombre_obj}</p>
                    {appliance.modelo && (
                      <p className="text-sm text-muted-foreground">Modelo: {appliance.modelo}</p>
                    )}
                    {appliance.elec_ubicacion && (
                      <Badge variant="secondary" className="text-xs mt-1">
                        {appliance.elec_ubicacion}
                      </Badge>
                    )}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleAdd(appliance.elec_id)}
                    disabled={addMutation.isPending}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4">
              {searchTerm ? 'No se encontraron electrodomésticos' : 'Todos los electrodomésticos del cliente ya están asociados'}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
