
import React, { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { FormModal } from "@/components/common/FormModal";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PlusCircle, Zap } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TicketSearch } from "@/components/common/TicketSearch";
import { ProductSearch } from "./ProductSearch";
import { ElectrodomesticoSearch } from "./ElectrodomesticoSearch";
import { 
  useCreateReparacionDetalleSimplificado,
} from "@/hooks/useSimplifiedApi";
import {
  useTiposReparacion,
  useTickets
} from "@/hooks/useApi";
import { useTicketCompleto } from "@/hooks/useReparacionesDetalle";
import { useI18n } from "@/contexts/I18nContext";

const quickRepairSchema = z.object({
  ticket_id: z.string().min(1, { message: "Seleccione un ticket" }),
  elec_id: z.string().min(1, { message: "Seleccione el electrodoméstico" }),
  falla_reparada: z.string().min(3, { message: "Describa la falla reparada" }),
  tipo_reparacion_id: z.string().min(1, { message: "Seleccione el tipo" }),
  costo_reparacion: z.string().min(1, { message: "Ingrese el costo" }),
  producto_usado_id: z.string().optional(),
  cantidad_usada: z.string().optional(),
});

type QuickRepairFormValues = z.infer<typeof quickRepairSchema>;

export function QuickRepairForm() {
  const { t } = useI18n();
  const { toast } = useToast();
  const createReparacionMutation = useCreateReparacionDetalleSimplificado();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const form = useForm<QuickRepairFormValues>({
    resolver: zodResolver(quickRepairSchema),
    defaultValues: {
      ticket_id: "",
      elec_id: "",
      falla_reparada: "",
      tipo_reparacion_id: "",
      costo_reparacion: "",
      producto_usado_id: "",
      cantidad_usada: "",
    },
  });

  const selectedTicketId = form.watch("ticket_id");
  const selectedProductoId = form.watch("producto_usado_id");

  const { data: tickets = [] } = useTickets();
  const { data: tiposReparacion = [] } = useTiposReparacion();
  const { data: ticketCompleto } = useTicketCompleto(
    selectedTicketId ? parseInt(selectedTicketId) : undefined
  );

  const selectedTicket = tickets.find((ticket: any) => 
    ticket.tic_id.toString() === selectedTicketId
  );

  const handleTicketChange = (ticketId: string) => {
    form.setValue("ticket_id", ticketId);
    form.setValue("elec_id", "");
  };

  const onSubmit = async (data: QuickRepairFormValues) => {
    try {
      const repId = selectedTicket?.rep_id;
      const ticketId = parseInt(data.ticket_id);
      const elecId = parseInt(data.elec_id);

      if (!ticketId || !repId || !elecId) {
        toast({
          title: t.common.error,
          description: t.repairs.formErrors.missingData,
          variant: "destructive",
        });
        return;
      }

      await createReparacionMutation.mutateAsync({
        rep_id: repId,
        tic_id: ticketId,
        elec_id: elecId,
        falla_reparada: data.falla_reparada,
        tipo_reparacion_id: parseInt(data.tipo_reparacion_id),
        costo_reparacion: parseFloat(data.costo_reparacion),
        producto_usado_id: data.producto_usado_id && data.producto_usado_id !== "none" ? parseInt(data.producto_usado_id) : null,
        cantidad_usada: data.cantidad_usada ? parseInt(data.cantidad_usada) : 0,
        notas_tecnico: null,
      });
      
      toast({
        title: t.repairs.quickRepairRegistered,
        description: t.repairs.repairSavedSuccessfully,
      });
      
      form.reset();
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error al registrar reparación:", error);
      toast({
        title: t.common.error,
        description: t.repairs.errorRegisteringRepair,
        variant: "destructive",
      });
    }
  };

  return (
    <FormModal
      title={t.repairs.quickRepairRegistration}
      description={t.repairs.registerRepairQuickly}
      triggerButton={
        <Button variant="default" size="sm" className="gap-2">
          <Zap className="h-4 w-4" />
          <span className="hidden sm:inline">{t.repairs.quickRegistration}</span>
          <span className="sm:hidden">{t.repairs.quick}</span>
        </Button>
      }
      submitButtonText={t.repairs.register}
      onSubmit={form.handleSubmit(onSubmit)}
      isLoading={form.formState.isSubmitting || createReparacionMutation.isPending}
      open={isDialogOpen}
      onOpenChange={setIsDialogOpen}
    >
      <Form {...form}>
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <FormField
            control={form.control}
            name="ticket_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.tickets.title} *</FormLabel>
                <FormControl>
                  <TicketSearch
                    value={field.value}
                    onValueChange={handleTicketChange}
                    placeholder={t.repairs.searchTicketPlaceholder}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {selectedTicketId && (
            <FormField
              control={form.control}
              name="elec_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.appliance} *</FormLabel>
                  <FormControl>
                    <ElectrodomesticoSearch
                      ticketId={parseInt(selectedTicketId)}
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder={t.repairs.selectEquipment}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="tipo_reparacion_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.type} *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t.repairs.type} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {tiposReparacion.map((tipo: any) => (
                        <SelectItem key={tipo.tipo_id} value={tipo.tipo_id.toString()}>
                          {tipo.tipo_nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="costo_reparacion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.repairs.cost} *</FormLabel>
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
          </div>

          <FormField
            control={form.control}
            name="falla_reparada"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.repairs.repairDescription} *</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder={t.repairs.repairDescriptionPlaceholder}
                    rows={3}
                    className="resize-none"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="producto_usado_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.repairs.usedPart} ({t.forms.optional})</FormLabel>
                <FormControl>
                  <ProductSearch
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder={t.repairs.searchPart}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {selectedProductoId && selectedProductoId !== "none" && (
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
        </div>
      </Form>
    </FormModal>
  );
}
