
import React, { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Wrench, Plus, Monitor } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TicketSearch } from "@/components/common/TicketSearch";
import { ElectrodomesticoSearch } from "@/components/repairs/ElectrodomesticoSearch";
import { TicketInfo } from "@/components/repairs/TicketInfo";
import { ProductSearch } from "@/components/repairs/ProductSearch";
import { useCreateReparacionDetalle, useTiposReparacion } from "@/hooks/useApi";
import { useTicketCompleto } from "@/hooks/useReparacionesDetalle";
import { useRepairStates, getStateColor } from "@/hooks/useRepairStates";
import { useRepairTypes, useTicketRepairValidation } from "@/hooks/useRepairValidation";
import { useWhatsAppNotifications } from "@/hooks/useWhatsAppNotifications";
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { useI18n } from "@/contexts/I18nContext";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Info } from "lucide-react";

const createRepairFormSchema = (tipoReparacionId?: string, isEditing?: boolean) => {
  const isIrreparable = tipoReparacionId === "3"; // Irreparable
  const isPresupuestoRechazado = tipoReparacionId === "6"; // Presupuesto Rechazado
  const isMantenimiento = tipoReparacionId === "5"; // Mantenimiento
  
  return z.object({
    ticket_id: z.string().min(1, "Debe seleccionar un ticket"),
    elec_id: isEditing ? z.string().optional() : z.string().min(1, "Debe seleccionar un electrodoméstico"),
    tipo_reparacion_id: z.string().min(1, "Debe seleccionar el tipo de reparación"),
    falla_reparada: z.string().min(1, "Descripción de la falla reparada requerida"),
    notas_tecnico: z.string().optional(),
    // Costo opcional para irreparables y presupuesto rechazado
    costo_reparacion: isIrreparable || isPresupuestoRechazado 
      ? z.string().optional() 
      : z.string().min(1, "Costo de reparación requerido"),
    producto_usado_id: z.string().optional(),
    cantidad_usada: z.string().optional(),
  });
};

type RepairFormValues = {
  ticket_id: string;
  elec_id: string;
  tipo_reparacion_id: string;
  falla_reparada: string;
  notas_tecnico?: string;
  costo_reparacion?: string;
  producto_usado_id?: string;
  cantidad_usada?: string;
};

interface RepairFormProps {
  onSuccess?: () => void;
  editingRepair?: any; // Para modo edición
  isEditing?: boolean;
}

export function RepairForm({ onSuccess, editingRepair, isEditing = false }: RepairFormProps) {
  const { t } = useI18n();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationState, setValidationState] = useState<{
    hasActiveRepair: boolean;
    repairDetails?: any;
  }>({ hasActiveRepair: false, repairDetails: null });
  
  const createReparacionDetalleMutation = useCreateReparacionDetalle();
  const { data: repairTypes = [] } = useRepairTypes();
  const { sendRepairNotification } = useWhatsAppNotifications();

  const form = useForm({
    resolver: zodResolver(createRepairFormSchema(undefined, isEditing)),
    defaultValues: {
      ticket_id: editingRepair?.tic_id?.toString() || "",
      elec_id: editingRepair?.elec_id?.toString() || "",
      tipo_reparacion_id: editingRepair?.tipo_reparacion_id?.toString() || "",
      falla_reparada: editingRepair?.falla_reparada || "",
      notas_tecnico: editingRepair?.notas_tecnico || "",
      costo_reparacion: editingRepair?.costo_reparacion?.toString() || "",
      producto_usado_id: editingRepair?.producto_usado_id?.toString() || "",
      cantidad_usada: editingRepair?.cantidad_usada?.toString() || "",
    },
  });

  const selectedTicketId = form.watch("ticket_id");
  const selectedRepairType = form.watch("tipo_reparacion_id");
  const selectedElecId = form.watch("elec_id");
  
  // Recreate schema when repair type changes
  React.useEffect(() => {
    const newSchema = createRepairFormSchema(selectedRepairType, isEditing);
    form.clearErrors(); // Clear previous validation errors
  }, [selectedRepairType, isEditing]);
  
  // Helper functions to determine field visibility
  const isIrreparable = selectedRepairType === "3";
  const isPresupuestoRechazado = selectedRepairType === "6";
  const isMantenimiento = selectedRepairType === "5";
  const requiresCost = !isIrreparable && !isPresupuestoRechazado;
  const allowsProducts = !isIrreparable && !isPresupuestoRechazado;

  // Tipos disponibles con reglas de transición desde Presupuesto
  const originalTipoId = editingRepair?.tipo_reparacion_id?.toString();
  const availableRepairTypes = React.useMemo(() => {
    if (isEditing) {
      if (originalTipoId === "1") {
        // Desde Presupuesto (1) se puede cambiar a Reparación (2) o Presupuesto Rechazado (6)
        return repairTypes.filter((t: any) => [2, 6].includes(t.tipo_id));
      }
      // En otros casos, bloquear el cambio mostrando solo el tipo original
      return repairTypes.filter((t: any) => t.tipo_id?.toString() === originalTipoId);
    }
    return repairTypes;
  }, [isEditing, originalTipoId, repairTypes]);

  // Validation for ticket + electrodoméstico duplicates
  const { data: ticketRepairValidation } = useTicketRepairValidation(
    selectedTicketId ? parseInt(selectedTicketId) : undefined,
    selectedElecId ? parseInt(selectedElecId) : undefined
  );

  // Get complete ticket information using the hook
  const { data: ticketData, isLoading: ticketLoading } = useTicketCompleto(
    selectedTicketId ? parseInt(selectedTicketId) : undefined
  );

  // Reset appliance selection when ticket changes
  React.useEffect(() => {
    if (selectedTicketId) {
      form.setValue("elec_id", "");
      setValidationState({ hasActiveRepair: false, repairDetails: null });
    }
  }, [selectedTicketId, form]);

  // Handle validation changes from ElectrodomesticoSearch
  const handleValidationChange = (hasActiveRepair: boolean, repairDetails?: any) => {
    setValidationState({ hasActiveRepair, repairDetails });
  };

  const handleSubmit = async (data: RepairFormValues) => {
    if (isSubmitting) return;
    
    // Prevent creating repair if ticket+electrodoméstico already has repair
    if (!isEditing && ticketRepairValidation?.hasRepairInTicket) {
      toast.error("Este electrodoméstico ya tiene una reparación registrada en este ticket.");
      return;
    }
    
    // Prevent creating repair if appliance has active repair
    if (!isEditing && validationState.hasActiveRepair) {
      toast.error("Este electrodoméstico ya tiene una reparación activa. Complete la reparación existente antes de crear una nueva.");
      return;
    }
    
    setIsSubmitting(true);
    console.log(isEditing ? '🔧 Updating repair detail:' : '🔧 Creating repair detail:', data);

    try {
      if (isEditing && editingRepair) {
        // Actualizar reparación existente
        const { error } = await supabase
          .from('reparacion_detalle')
          .update({
            tipo_reparacion_id: parseInt(data.tipo_reparacion_id),
            falla_reparada: data.falla_reparada,
            notas_tecnico: data.notas_tecnico || null,
            costo_reparacion: data.costo_reparacion ? parseFloat(data.costo_reparacion) : 0,
            producto_usado_id: data.producto_usado_id ? parseInt(data.producto_usado_id) : null,
            cantidad_usada: data.cantidad_usada ? parseInt(data.cantidad_usada) : null,
          })
          .eq('detalle_id', editingRepair.detalle_id);

        if (error) throw error;
        toast.success('Reparación actualizada exitosamente');
      } else {
        // Crear nueva reparación
        await createReparacionDetalleMutation.mutateAsync({
          tic_id: parseInt(data.ticket_id),
          rep_id: ticketData?.reparacion?.rep_id || 1,
          elec_id: parseInt(data.elec_id),
          tipo_reparacion_id: parseInt(data.tipo_reparacion_id),
          falla_reparada: data.falla_reparada,
          notas_tecnico: data.notas_tecnico || undefined,
          costo_reparacion: data.costo_reparacion ? parseFloat(data.costo_reparacion) : 0,
          producto_usado_id: data.producto_usado_id ? parseInt(data.producto_usado_id) : undefined,
          cantidad_usada: data.cantidad_usada ? parseInt(data.cantidad_usada) : undefined,
        });

        // Estados se manejan automáticamente por trigger actualizar_estado_reparacion()
        toast.success(t.repairs.repairRegistered);
        
        // Send WhatsApp notification for new repairs
        if (ticketData?.cliente && ticketData?.electrodomesticos) {
          const clientPhone = ticketData.cliente.cli_telefono || ticketData.cliente.cli_telefono2;
          if (clientPhone && ticketData.electrodomesticos.elec_id === parseInt(data.elec_id)) {
            sendRepairNotification({
              clientName: ticketData.cliente.cli_nombre,
              clientPhone: clientPhone,
              appliance: ticketData.electrodomesticos.elec_nombre_obj,
              fault: data.falla_reparada,
              ticketId: parseInt(data.ticket_id)
            });
          }
        }
      }
      
      // Reset form only if not editing
      if (!isEditing) {
        form.reset();
      }
      onSuccess?.();
    } catch (error) {
      console.error(isEditing ? "❌ Error updating repair detail:" : "❌ Error creating repair detail:", error);
      toast.error(isEditing ? "Error al actualizar la reparación" : t.repairs.errorRegisteringRepair);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Wrench className="mr-2 h-5 w-5" />
              {isEditing ? 'Editar Reparación' : t.repairs.newRepair}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Selector de Ticket */}
            <FormField
              control={form.control}
              name="ticket_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.selectTicket} *</FormLabel>
                  <FormControl>
                    <TicketSearch
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder={t.repairs.searchTicketPlaceholder}
                      disabled={isEditing}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Información del Ticket Seleccionado */}
            {ticketData && (
              <TicketInfo ticket={ticketData} />
            )}

            {/* Selector de Electrodoméstico o información read-only */}
            {isEditing && editingRepair?.electrodomestico ? (
              <div className="space-y-2">
                <FormLabel>{t.repairs.equipmentToRepair}</FormLabel>
                <div className="flex items-center gap-2 p-3 border rounded-md bg-muted/50">
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {editingRepair.electrodomestico.elec_nombre_obj}
                    </p>
                    {editingRepair.electrodomestico.modelo && (
                      <p className="text-xs text-muted-foreground">
                        Modelo: {editingRepair.electrodomestico.modelo}
                      </p>
                    )}
                    {editingRepair.electrodomestico.elec_ubicacion && (
                      <p className="text-xs text-muted-foreground">
                        {editingRepair.electrodomestico.elec_ubicacion}
                      </p>
                    )}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    No modificable
                  </Badge>
                </div>
              </div>
            ) : (
              <FormField
                control={form.control}
                name="elec_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.repairs.equipmentToRepair} *</FormLabel>
                    <FormControl>
                      <ElectrodomesticoSearch
                        ticketId={selectedTicketId ? parseInt(selectedTicketId) : undefined}
                        value={field.value}
                        onValueChange={field.onChange}
                        onValidationChange={handleValidationChange}
                        placeholder={t.repairs.selectEquipmentPlaceholder}
                        disabled={!selectedTicketId || ticketLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Validation Warning */}
            {validationState.hasActiveRepair && !isEditing && (
              <Alert className="border-amber-200 bg-amber-50">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800">
                  <strong>Advertencia:</strong> Este electrodoméstico ya tiene una reparación activa 
                  {validationState.repairDetails && (
                    <span> (Ticket #{validationState.repairDetails.ticket?.tic_id} - {validationState.repairDetails.tipo_reparacion?.tipo_nombre})</span>
                  )}. 
                  Complete la reparación existente antes de crear una nueva.
                </AlertDescription>
              </Alert>
            )}

            {/* Tipo de Reparación */}
            <FormField
              control={form.control}
              name="tipo_reparacion_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.repairType} *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger disabled={isEditing && originalTipoId !== "1"}>
                        <SelectValue placeholder={t.repairs.selectType} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {availableRepairTypes.map((tipo: any) => (
                        <SelectItem key={tipo.tipo_id} value={tipo.tipo_id.toString()}>
                          <div className="flex flex-col">
                            <span>{tipo.tipo_nombre}</span>
                            {tipo.tipo_descripcion && (
                              <span className="text-xs text-muted-foreground">
                                {tipo.tipo_descripcion}
                              </span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Información sobre tipos de reparación */}
            {isIrreparable && (
              <Alert className="border-red-200 bg-red-50">
                <Info className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>{t.repairs.irreparable}:</strong> {t.repairs.irreparableInfo}
                </AlertDescription>
              </Alert>
            )}
            {isPresupuestoRechazado && (
              <Alert className="border-amber-200 bg-amber-50">
                <Info className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800">
                  <strong>{t.repairs.budgetRejected}:</strong> {t.repairs.budgetRejectedInfo}
                </AlertDescription>
              </Alert>
            )}
            
            {isMantenimiento && (
              <Alert className="border-green-200 bg-green-50">
                <Info className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  <strong>{t.repairs.maintenance}:</strong> {t.repairs.maintenanceInfo}
                </AlertDescription>
              </Alert>
            )}

            {/* Validación de electrodomésticos duplicados por ticket */}
            {!isEditing && ticketRepairValidation?.hasRepairInTicket && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>{t.repairs.error}:</strong> {t.repairs.cannotAddDuplicateRepair}
                </AlertDescription>
              </Alert>
            )}

            {/* Descripción de la Falla Reparada */}
            <FormField
              control={form.control}
              name="falla_reparada"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.repairedFailure} *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder={t.repairs.failureDescriptionPlaceholder}
                      rows={3}
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Costo de Reparación - Oculto para irreparables y diagnósticos */}
            {requiresCost && (
              <FormField
                control={form.control}
                name="costo_reparacion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.repairs.repairCost} *</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.01"
                        placeholder="0.00" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            
            {/* Costo opcional para presupuesto rechazado */}
            {isPresupuestoRechazado && (
              <FormField
                control={form.control}
                name="costo_reparacion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.repairs.repairCost} (Opcional para presupuesto rechazado)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.01"
                        placeholder="0.00" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Notas del Técnico */}
            <FormField
              control={form.control}
              name="notas_tecnico"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.technicianNotes}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t.repairs.technicianNotesPlaceholder}
                      rows={2}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Producto Usado - Oculto para irreparables y diagnósticos */}
            {allowsProducts && (
              <FormField
                control={form.control}
                name="producto_usado_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.repairs.usedProduct} ({t.forms.optional})</FormLabel>
                    <FormControl>
                      <ProductSearch
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder={t.repairs.searchProductPlaceholder}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Cantidad solo si se seleccionó un producto y se permite usar productos */}
            {allowsProducts && form.watch("producto_usado_id") && form.watch("producto_usado_id") !== "none" && (
              <FormField
                control={form.control}
                name="cantidad_usada"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.repairs.quantityUsed} *</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        min="1"
                        placeholder="1" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button 
            type="submit" 
            disabled={isSubmitting || (!ticketData && !isEditing) || (validationState.hasActiveRepair && !isEditing) || (ticketRepairValidation?.hasRepairInTicket && !isEditing)} 
            className="min-w-[120px]"
          >
            <Plus className="mr-2 h-4 w-4" />
            {isSubmitting 
              ? (isEditing ? 'Actualizando...' : t.repairs.registering)
              : (isEditing ? 'Actualizar Reparación' : t.repairs.registerRepair)
            }
          </Button>
        </div>
      </form>
    </Form>
  );
}
