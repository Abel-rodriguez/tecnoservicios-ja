
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Trash2, Wrench, Edit, Save, X, Calendar, Settings, MapPin, AlertCircle } from 'lucide-react';
import { useRemoveElectrodomesticoFromTicket } from '@/hooks/useOptimizedTicketsNew';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface TicketApplianceManagerProps {
  ticketId: number;
  currentAppliances: any[];
  availableAppliances: any[];
  onUpdate?: () => void;
}

export const TicketApplianceManager: React.FC<TicketApplianceManagerProps> = ({
  ticketId,
  currentAppliances = [],
  onUpdate
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<any>({});
  const [isUpdating, setIsUpdating] = useState(false);
  
  const removeMutation = useRemoveElectrodomesticoFromTicket();

  // Ensure arrays are properly handled
  const safeCurrentAppliances = Array.isArray(currentAppliances) ? currentAppliances : [];

  const handleRemove = async (elecId: number) => {
    try {
      await removeMutation.mutateAsync({ ticketId, elecId });
      onUpdate?.();
    } catch (error) {
      console.error('Error removing appliance:', error);
    }
  };

  const handleEdit = (appliance: any) => {
    setEditingId(appliance.elec_id);
    setEditForm({
      elec_nombre_obj: appliance.elec_nombre_obj || '',
      modelo: appliance.modelo || '',
      numero_serie: appliance.numero_serie || '',
      elec_ubicacion: appliance.elec_ubicacion || '',
      elec_falla: appliance.elec_falla || '',
      año_fabricacion: appliance.año_fabricacion || ''
    });
  };

  const handleSave = async (elecId: number) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('electrodomesticos')
        .update({
          elec_nombre_obj: editForm.elec_nombre_obj,
          modelo: editForm.modelo,
          numero_serie: editForm.numero_serie,
          elec_ubicacion: editForm.elec_ubicacion,
          elec_falla: editForm.elec_falla,
          año_fabricacion: editForm.año_fabricacion ? parseInt(editForm.año_fabricacion) : null
        })
        .eq('elec_id', elecId);

      if (error) throw error;

      toast.success('Electrodoméstico actualizado exitosamente');
      setEditingId(null);
      setEditForm({});
      onUpdate?.();
    } catch (error) {
      console.error('Error updating appliance:', error);
      toast.error('Error al actualizar el electrodoméstico');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-4">
      {/* Current Appliances */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            Electrodomésticos en este Ticket ({safeCurrentAppliances.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {safeCurrentAppliances.length > 0 ? (
            <div className="space-y-4">
              {safeCurrentAppliances.map((appliance) => (
                <Card key={appliance.elec_id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    {editingId === appliance.elec_id ? (
                      // Edit Mode
                      <div className="space-y-4">
                        <div className="flex items-center justify-between mb-4">
                          <Badge variant="secondary" className="text-xs">
                            ID: {appliance.elec_id}
                          </Badge>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleSave(appliance.elec_id)}
                              disabled={isUpdating}
                            >
                              <Save className="w-4 h-4 mr-1" />
                              Guardar
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleCancel}
                              disabled={isUpdating}
                            >
                              <X className="w-4 h-4 mr-1" />
                              Cancelar
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Nombre del Electrodoméstico</label>
                            <Input
                              value={editForm.elec_nombre_obj}
                              onChange={(e) => setEditForm({...editForm, elec_nombre_obj: e.target.value})}
                              placeholder="Nombre del electrodoméstico"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Modelo</label>
                            <Input
                              value={editForm.modelo}
                              onChange={(e) => setEditForm({...editForm, modelo: e.target.value})}
                              placeholder="Modelo"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Número de Serie</label>
                            <Input
                              value={editForm.numero_serie}
                              onChange={(e) => setEditForm({...editForm, numero_serie: e.target.value})}
                              placeholder="Número de serie"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Ubicación</label>
                            <Input
                              value={editForm.elec_ubicacion}
                              onChange={(e) => setEditForm({...editForm, elec_ubicacion: e.target.value})}
                              placeholder="Ubicación"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Año de Fabricación</label>
                            <Input
                              type="number"
                              value={editForm.año_fabricacion}
                              onChange={(e) => setEditForm({...editForm, año_fabricacion: e.target.value})}
                              placeholder="Año de fabricación"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="text-sm font-medium text-muted-foreground">Falla Reportada</label>
                            <Textarea
                              value={editForm.elec_falla}
                              onChange={(e) => setEditForm({...editForm, elec_falla: e.target.value})}
                              placeholder="Descripción de la falla"
                              rows={3}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      // View Mode
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              ID: {appliance.elec_id}
                            </Badge>
                            {appliance.elec_falla && appliance.elec_falla.trim() !== '' && (
                              <Badge variant="destructive" className="text-xs">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                Con Falla
                              </Badge>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(appliance)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRemove(appliance.elec_id)}
                              disabled={removeMutation.isPending}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg">{appliance.elec_nombre_obj}</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {appliance.modelo && (
                            <div className="flex items-start space-x-2">
                              <Settings className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-xs text-muted-foreground">Modelo</p>
                                <p className="font-medium">{appliance.modelo}</p>
                              </div>
                            </div>
                          )}

                          {appliance.numero_serie && (
                            <div className="flex items-start space-x-2">
                              <Settings className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-xs text-muted-foreground">Número de Serie</p>
                                <p className="font-medium font-mono text-sm">{appliance.numero_serie}</p>
                              </div>
                            </div>
                          )}

                          {appliance.elec_ubicacion && (
                            <div className="flex items-start space-x-2">
                              <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-xs text-muted-foreground">Ubicación</p>
                                <p className="font-medium">{appliance.elec_ubicacion}</p>
                              </div>
                            </div>
                          )}

                          {appliance.año_fabricacion && (
                            <div className="flex items-start space-x-2">
                              <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-xs text-muted-foreground">Año de Fabricación</p>
                                <p className="font-medium">{appliance.año_fabricacion}</p>
                              </div>
                            </div>
                          )}

                          {appliance.created_at && (
                            <div className="flex items-start space-x-2">
                              <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-xs text-muted-foreground">Fecha de Registro</p>
                                <p className="font-medium">{formatDate(appliance.created_at)}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        {appliance.elec_falla && appliance.elec_falla.trim() !== '' && (
                          <div className="mt-4 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                            <div className="flex items-start space-x-2">
                              <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-destructive text-sm font-medium mb-1">Falla Reportada</p>
                                <p className="text-sm text-destructive/80">{appliance.elec_falla}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4">
              No hay electrodomésticos asociados a este ticket
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
