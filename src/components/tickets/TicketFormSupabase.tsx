import React, { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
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
import { UserPlus, Ticket, Plus, Trash2, Wrench } from "lucide-react";
import { ClientSearch } from "@/components/common/ClientSearch";
import { Combobox } from "@/components/ui/combobox";
import { 
  useCreateCliente,
  useCreateElectrodomestico,
  useCreateReparacion
} from "@/hooks/useApi";
import { useCreateTicketSupabase } from "@/hooks/useTicketsSupabase";
import { toast } from "sonner";
import { useI18n } from "@/contexts/I18nContext";
import { supabase } from "@/integrations/supabase/client";
import { useApplianceSuggestions, useBrandSuggestions } from "@/hooks/useApplianceSuggestions";

const createTicketFormSchema = (t: any) => {
  const electrodomesticoSchema = z.object({
    elec_nombre_obj: z.string().min(1, t.forms.validation.applianceNameRequired)
      .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, t.forms.validation.nameOnlyLetters),
    elec_falla: z.string().min(1, t.forms.validation.reportedFaultRequired),
    elec_ubicacion: z.string().min(1, t.forms.validation.locationRequired),
    modelo: z.string().optional(),
  });

  return z.object({
    isNewClient: z.boolean(),
    cliente_id: z.string().optional(),
    cli_nombre: z.string().optional()
      .refine((val) => !val || /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(val), {
        message: t.forms.validation.nameOnlyLetters
      }),
    cli_cedula: z.string().optional()
      .refine((val) => !val || (val.length >= 7 && val.length <= 8), {
        message: 'La cédula debe tener entre 7 y 8 dígitos'
      }),
    cli_telefono: z.string().optional()
      .refine((val) => !val || (val.length >= 11 && val.length <= 12), {
        message: 'El teléfono debe tener entre 11 y 12 dígitos'
      }),
    cli_telefono2: z.string().optional()
      .refine((val) => !val || val.length <= 12, {
        message: 'El teléfono no debe exceder 12 dígitos'
      }),
    electrodomesticos: z.array(electrodomesticoSchema).min(1, t.forms.validation.mustAddAtLeastOneAppliance),
    rep_falla_ec: z.string().optional(),
    tic_note: z.string().optional(),
  }).refine((data) => {
    if (data.isNewClient) {
      return data.cli_nombre && data.cli_cedula && data.cli_telefono;
    } else {
      return data.cliente_id;
    }
  }, {
    message: t.forms.validation.completeAllRequiredFields,
  });
};

interface TicketFormSupabaseProps {
  preselectedClientId?: number;
  onSuccess?: () => void;
}

export function TicketFormSupabase({ preselectedClientId, onSuccess }: TicketFormSupabaseProps) {
  const { t } = useI18n();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const ticketFormSchema = createTicketFormSchema(t);
  type TicketFormValues = z.infer<typeof ticketFormSchema>;
  
  const createTicketMutation = useCreateTicketSupabase();
  const createClienteMutation = useCreateCliente();
  const createElectrodomesticoMutation = useCreateElectrodomestico();
  const createReparacionMutation = useCreateReparacion();
  
  const appliancesQuery = useApplianceSuggestions();
  const brandsQuery = useBrandSuggestions();
  
  const applianceSuggestions = appliancesQuery.data || [];
  const brandSuggestions = brandsQuery.data || [];

  const form = useForm<TicketFormValues>({
    resolver: zodResolver(ticketFormSchema),
    defaultValues: {
      isNewClient: !preselectedClientId,
      cliente_id: preselectedClientId?.toString() || "",
      cli_nombre: "",
      cli_cedula: "",
      cli_telefono: "",
      cli_telefono2: "",
      electrodomesticos: [{
        elec_nombre_obj: "",
        elec_falla: "",
        elec_ubicacion: "Taller",
        modelo: "",
      }],
      rep_falla_ec: "",
      tic_note: "",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "electrodomesticos"
  });

  const isNewClient = form.watch("isNewClient");

  const addElectrodomestico = () => {
    append({
      elec_nombre_obj: "",
      elec_falla: "",
      elec_ubicacion: "Taller",
      modelo: "",
    });
  };

  const removeElectrodomestico = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const handleSubmit = async (data: TicketFormValues) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    console.log('🎫 Starting ticket creation process:', data);

    try {
      let clienteId: number;

      if (data.isNewClient) {
        // Verificar si ya existe un cliente con esta cédula
        console.log('🔍 Checking if client with cedula already exists...');
        const { data: existingClients, error: checkError } = await supabase
          .from('cliente')
          .select('cliente_id, cli_nombre, cli_cedula')
          .eq('cli_cedula', parseInt(data.cli_cedula!))
          .limit(1);

        if (checkError) {
          console.error('❌ Error checking existing client:', checkError);
          throw checkError;
        }

        if (existingClients && existingClients.length > 0) {
          const existingClient = existingClients[0];
          toast.error(`Ya existe un cliente con la cédula ${data.cli_cedula}. Cliente: ${existingClient.cli_nombre}`);
          setIsSubmitting(false);
          return;
        }

        console.log('👤 Creating new client...');
        const newClient = await createClienteMutation.mutateAsync({
          cli_nombre: data.cli_nombre!,
          cli_cedula: parseInt(data.cli_cedula!),
          cli_telefono: data.cli_telefono!,
          cli_telefono2: data.cli_telefono2 || null,
        });
        clienteId = newClient.cliente_id;
        console.log('✅ New client created with ID:', clienteId);
      } else {
        clienteId = parseInt(data.cliente_id!);
        console.log('👤 Using existing client ID:', clienteId);
      }

      // Crear todos los electrodomésticos
      console.log('🔧 Creating electrodomésticos...');
      const electrodomesticoIds: number[] = [];
      
      for (const elec of data.electrodomesticos) {
        const newElectrodomestico = await createElectrodomesticoMutation.mutateAsync({
          cliente_id: clienteId,
          elec_nombre_obj: elec.elec_nombre_obj,
          elec_falla: elec.elec_falla,
          elec_ubicacion: elec.elec_ubicacion || null,
          modelo: elec.modelo || null,
        });
        electrodomesticoIds.push(newElectrodomestico.elec_id);
        console.log('✅ Electrodoméstico created with ID:', newElectrodomestico.elec_id);
      }

      // Crear reparación (usar el primer electrodoméstico)
      console.log('🔨 Creating reparacion...');
      const newReparacion = await createReparacionMutation.mutateAsync({
        cliente_id: clienteId,
        elec_id: electrodomesticoIds[0],
        rep_falla_ec: data.rep_falla_ec,
      });
      console.log('✅ Reparacion created with ID:', newReparacion.rep_id);

      // Crear ticket con todos los electrodomésticos
      console.log('🎫 Creating ticket with all appliances...');
      const newTicket = await createTicketMutation.mutateAsync({
        cliente_id: clienteId,
        rep_id: newReparacion.rep_id,
        tic_note: data.tic_note || undefined,
        electrodomestico_ids: electrodomesticoIds,
      });
      console.log('✅ Ticket created with ID:', newTicket.tic_id);

      const successMessage = data.isNewClient 
        ? `${t.forms.messages.clientCreatedAndTicketCreated}${newTicket.tic_id} ${t.forms.messages.withAppliances} ${electrodomesticoIds.length} ${t.equipment.title.toLowerCase()}(s)`
        : `${t.forms.messages.ticketCreated}${newTicket.tic_id} ${t.forms.messages.withAppliances} ${electrodomesticoIds.length} ${t.equipment.title.toLowerCase()}(s)`;
      
      toast.success(successMessage);

      // Reset form
      form.reset({
        isNewClient: !preselectedClientId,
        cliente_id: preselectedClientId?.toString() || "",
        cli_nombre: "",
        cli_cedula: "",
        cli_telefono: "",
        cli_telefono2: "",
        electrodomesticos: [{
          elec_nombre_obj: "",
          elec_falla: "",
          elec_ubicacion: "Taller",
          modelo: "",
        }],
        rep_falla_ec: "",
        tic_note: "",
      });

      onSuccess?.();
    } catch (error) {
      console.error("❌ Error creating ticket:", error);
      toast.error(t.forms.messages.errorCreatingTicket);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        {/* Selector de tipo de cliente - solo si no hay cliente preseleccionado */}
        {!preselectedClientId && (
          <FormField
            control={form.control}
            name="isNewClient"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.forms.clientType}</FormLabel>
                <Select 
                  value={field.value ? "new" : "existing"} 
                  onValueChange={(value) => {
                    field.onChange(value === "new");
                    form.reset({
                      isNewClient: value === "new",
                      electrodomesticos: [{
                        elec_nombre_obj: "",
                        elec_falla: "",
                        elec_ubicacion: "Taller",
                        modelo: "",
                      }],
                      rep_falla_ec: ""
                    });
                  }}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t.forms.selectOption} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="existing">{t.forms.existingClient}</SelectItem>
                    <SelectItem value="new">{t.forms.newClient}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* Selector de cliente existente */}
        {!preselectedClientId && !isNewClient && (
          <FormField
            control={form.control}
            name="cliente_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.tickets.client} *</FormLabel>
                <FormControl>
                  <ClientSearch
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder={t.forms.searchClient}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* Formulario para cliente nuevo */}  
        {isNewClient && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <UserPlus className="mr-2 h-5 w-5" />
                {t.forms.clientInformation}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="cli_cedula"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.clients.cedula} *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder={t.forms.idNumber} 
                        {...field}
                        type="number"
                        onBlur={async (e) => {
                          field.onBlur();
                          const cedula = e.target.value;
                          if (cedula) {
                            const { data } = await supabase
                              .from('cliente')
                              .select('cli_nombre, cli_cedula')
                              .eq('cli_cedula', parseInt(cedula))
                              .limit(1);
                            if (data && data.length > 0) {
                              toast.error(`${t.tickets.cedulaExists}: ${data[0].cli_nombre}`);
                            }
                          }
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cli_nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.forms.fullName} *</FormLabel>
                    <FormControl>
                      <Input placeholder={t.forms.enterName} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="cli_telefono"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.forms.primaryPhone} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t.forms.enterPhone} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="cli_telefono2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.forms.secondaryPhone}</FormLabel>
                      <FormControl>
                        <Input placeholder={t.forms.enterPhone} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lista de Electrodomésticos */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center">
                <Wrench className="mr-2 h-5 w-5" />
                {t.forms.appliances} ({fields.length})
                <span className="ml-2 text-sm text-muted-foreground font-normal">
                  ✅ {t.forms.willBeAssociatedToTicket}
                </span>
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addElectrodomestico}
              >
                <Plus className="w-4 h-4 mr-2" />
                {t.forms.addAppliance}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {fields.map((field, index) => (
              <Card key={field.id} className="border-dashed">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center">
                      {t.forms.applianceNumber}{index + 1}
                      <span className="ml-2 text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                        {t.forms.associatedToTicket}
                      </span>
                    </CardTitle>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeElectrodomestico(index)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name={`electrodomesticos.${index}.elec_nombre_obj`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.forms.applianceName} *</FormLabel>
                        <FormControl>
                          <Combobox
                            options={applianceSuggestions}
                            value={field.value}
                            onChange={field.onChange}
                            placeholder={t.forms.selectAppliance || "Seleccionar electrodoméstico..."}
                            searchPlaceholder={t.forms.searchAppliance || "Buscar electrodoméstico..."}
                            emptyText="No se encontraron resultados."
                            allowCustom={true}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name={`electrodomesticos.${index}.elec_ubicacion`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.forms.location} *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={t.forms.selectLocation} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Taller">{t.forms.workshop}</SelectItem>
                              <SelectItem value="Almacén">{t.forms.warehouse}</SelectItem>
                              <SelectItem value="Casa">{t.forms.home}</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`electrodomesticos.${index}.modelo`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.forms.model}</FormLabel>
                          <FormControl>
                            <Combobox
                              options={brandSuggestions}
                              value={field.value || ""}
                              onChange={field.onChange}
                              placeholder={t.forms.selectBrand || "Seleccionar marca/modelo..."}
                              searchPlaceholder={t.forms.searchBrand || "Buscar marca..."}
                              emptyText="No se encontraron resultados."
                              allowCustom={true}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name={`electrodomesticos.${index}.elec_falla`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.forms.reportedFault} *</FormLabel>
                        <FormControl>
                          <Textarea placeholder={t.forms.reportedFaultPlaceholder} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        {/* Descripción del problema (opcional) */}
        <FormField
          control={form.control}
          name="rep_falla_ec"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.problemDescription}</FormLabel>
              <FormControl>
                <Textarea placeholder={t.forms.problemDescriptionPlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Notas del ticket */}
        <FormField
          control={form.control}
          name="tic_note"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.ticketNotes}</FormLabel>
              <FormControl>
                <Textarea placeholder={t.forms.ticketNotesPlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Botón de envío */}
        <Button 
          type="submit" 
          className="w-full" 
          disabled={isSubmitting}
        >
          <Ticket className="w-4 h-4 mr-2" />
          {isSubmitting ? t.forms.creating : t.forms.createTicket}
        </Button>
      </form>
    </Form>
  );
}