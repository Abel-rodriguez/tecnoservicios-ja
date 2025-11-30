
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
import { PlusCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateElectrodomestico } from "@/hooks/useApi";

const equipmentFormSchema = z.object({
  elec_nombre_obj: z.string().min(2, { message: "El nombre es requerido" }),
  elec_falla: z.string().optional(),
  elec_ubicacion: z.string().optional(),
});

type EquipmentFormValues = z.infer<typeof equipmentFormSchema>;

interface AddEquipmentFormProps {
  clienteId?: number;
}

export function AddEquipmentForm({ clienteId }: AddEquipmentFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createElectrodomesticoMutation = useCreateElectrodomestico();
  
  const form = useForm<EquipmentFormValues>({
    resolver: zodResolver(equipmentFormSchema),
    defaultValues: {
      elec_nombre_obj: "",
      elec_falla: "",
      elec_ubicacion: "",
    },
  });

  const onSubmit = async (data: EquipmentFormValues) => {
    try {
      if (!clienteId) {
        throw new Error("ID de cliente no proporcionado");
      }
      
      await createElectrodomesticoMutation.mutateAsync({
        cliente_id: clienteId,
        elec_nombre_obj: data.elec_nombre_obj,
        elec_falla: data.elec_falla || null,
        elec_ubicacion: data.elec_ubicacion || null,
        modelo: null,
        numero_serie: null,
        año_fabricacion: null,
      });
      
      toast({
        title: "Electrodoméstico agregado",
        description: "El electrodoméstico ha sido agregado exitosamente",
      });
      
      // Resetear el formulario
      form.reset();
    } catch (error) {
      console.error("Error al agregar electrodoméstico:", error);
      toast({
        title: "Error",
        description: "Ha ocurrido un error al agregar el electrodoméstico",
        variant: "destructive",
      });
    }
  };

  return (
    <FormModal
      title="Agregar Electrodoméstico"
      description="Ingrese los datos del nuevo electrodoméstico"
      triggerButton={
        <Button variant="default" size="sm">
          <PlusCircle className="mr-2 h-4 w-4" />
          Nuevo Electrodoméstico
        </Button>
      }
      submitButtonText="Guardar"
      onSubmit={form.handleSubmit(onSubmit)}
      isLoading={form.formState.isSubmitting || createElectrodomesticoMutation.isPending}
    >
      <Form {...form}>
        <FormField
          control={form.control}
          name="elec_nombre_obj"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input placeholder="Nombre del electrodoméstico" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="elec_falla"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Falla reportada</FormLabel>
              <FormControl>
                <Textarea placeholder="Descripción de la falla" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="elec_ubicacion"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ubicación</FormLabel>
              <FormControl>
                <Input placeholder="Ubicación del electrodoméstico" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </Form>
    </FormModal>
  );
}
