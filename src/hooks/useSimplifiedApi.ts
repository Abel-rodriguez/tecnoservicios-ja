
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getCurrentUserName } from '@/utils/userUtils';

// Hook for users with simplified role management
export function useUsuarios() {
  return useQuery({
    queryKey: ['usuarios'],
    queryFn: async () => {
      console.log("Fetching usuarios...");
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .order('fecha_creacion', { ascending: false });
        
      if (error) {
        console.error("Error al obtener usuarios:", error);
        toast.error(`Error al cargar usuarios: ${error.message}`);
        throw error;
      }
      
      console.log("Usuarios obtenidos:", data);
      return data;
    }
  });
}

// Hook for creating users
export function useCreateUsuario() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Creando usuario:", data);
      
      const { data: newData, error } = await supabase
        .from('usuarios')
        .insert(data)
        .select();
      
      if (error) {
        console.error("Error al crear usuario:", error);
        toast.error(`Error al crear usuario: ${error.message}`);
        throw error;
      }
      
      console.log("Usuario creado:", newData);
      return newData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['tecnicos'] });
      toast.success("Usuario creado exitosamente");
    }
  });
}

// Hook for deleting users
export function useDeleteUsuario() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (usuarioId: number) => {
      console.log("Eliminando usuario:", usuarioId);
      
      const { error } = await supabase
        .from('usuarios')
        .delete()
        .eq('usuario_id', usuarioId);
      
      if (error) {
        console.error("Error al eliminar usuario:", error);
        toast.error(`Error al eliminar usuario: ${error.message}`);
        throw error;
      }
      
      console.log("Usuario eliminado:", usuarioId);
      return usuarioId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['tecnicos'] });
      toast.success("Usuario eliminado exitosamente");
    }
  });
}

// Hook for technicians (users with 'tecnico' role)
export function useTecnicos() {
  return useQuery({
    queryKey: ['tecnicos'],
    queryFn: async () => {
      console.log("Fetching técnicos...");
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('rol', 'tecnico')
        .eq('activo', true)
        .order('nombre');
        
      if (error) {
        console.error("Error al obtener técnicos:", error);
        toast.error(`Error al cargar técnicos: ${error.message}`);
        throw error;
      }
      
      console.log("Técnicos obtenidos:", data);
      return data;
    }
  });
}

// Hook for simplified products (no providers or units)
export function useProductosSimplificados(categoriaId?: number) {
  return useQuery({
    queryKey: ['productos_simplificados', categoriaId],
    queryFn: async () => {
      console.log("Fetching productos simplificados...", categoriaId);
      
      let query = supabase
        .from('productos_inventario')
        .select(`
          *,
          categorias_inventario:categoria_id (
            categoria_nombre
          )
        `)
        .eq('activo', true);
      
      if (categoriaId) {
        query = query.eq('categoria_id', categoriaId);
      }
      
      const { data, error } = await query.order('producto_nombre');
      
      if (error) {
        console.error("Error al obtener productos:", error);
        toast.error(`Error al cargar productos: ${error.message}`);
        throw error;
      }
      
      console.log("Productos obtenidos:", data);
      return data;
    }
  });
}

// Hook for creating products
export function useCreateProducto() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Creando producto:", data);
      
      const { data: newData, error } = await supabase
        .from('productos_inventario')
        .insert(data)
        .select();
      
      if (error) {
        console.error("Error al crear producto:", error);
        toast.error(`Error al crear producto: ${error.message}`);
        throw error;
      }
      
      console.log("Producto creado:", newData);
      return newData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos_simplificados'] });
      toast.success("Producto creado exitosamente");
    }
  });
}

// Hook for updating products
export function useUpdateProducto() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      console.log("Actualizando producto:", id, data);
      
      const { data: updatedData, error } = await supabase
        .from('productos_inventario')
        .update(data)
        .eq('producto_id', id)
        .select();
      
      if (error) {
        console.error("Error al actualizar producto:", error);
        toast.error(`Error al actualizar producto: ${error.message}`);
        throw error;
      }
      
      console.log("Producto actualizado:", updatedData);
      return updatedData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos_simplificados'] });
      toast.success("Producto actualizado exitosamente");
    }
  });
}

// Hook for deleting products
export function useDeleteProducto() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (productoId: number) => {
      console.log("Eliminando producto:", productoId);
      
      const { error } = await supabase
        .from('productos_inventario')
        .delete()
        .eq('producto_id', productoId);
      
      if (error) {
        console.error("Error al eliminar producto:", error);
        toast.error(`Error al eliminar producto: ${error.message}`);
        throw error;
      }
      
      console.log("Producto eliminado:", productoId);
      return productoId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos_simplificados'] });
      toast.success("Producto eliminado exitosamente");
    }
  });
}

// Hook for simplified appliances (no brands or types)
export function useElectrodomesticosSimplificados(clienteId?: number) {
  return useQuery({
    queryKey: ['electrodomesticos_simplificados', clienteId],
    queryFn: async () => {
      console.log("Fetching electrodomésticos simplificados, clienteId:", clienteId);
      
      let query = supabase
        .from('electrodomesticos')
        .select(`
          *,
          cliente:cliente_id (
            cli_nombre,
            cli_cedula,
            cli_telefono
          )
        `);
      
      if (clienteId) {
        query = query.eq('cliente_id', clienteId);
      }
      
      const { data, error } = await query.order('elec_nombre_obj');
      
      if (error) {
        console.error("Error al obtener electrodomésticos:", error);
        toast.error(`Error al cargar electrodomésticos: ${error.message}`);
        throw error;
      }
      
      console.log("Electrodomésticos obtenidos:", data);
      return data || [];
    }
  });
}

// Hook for creating appliances
export function useCreateElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Creando electrodoméstico:", data);
      
      const createdBy = await getCurrentUserName();
      
      const { data: newData, error } = await supabase
        .from('electrodomesticos')
        .insert({ ...data, creado_por: createdBy })
        .select();
      
      if (error) {
        console.error("Error al crear electrodoméstico:", error);
        toast.error(`Error al crear electrodoméstico: ${error.message}`);
        throw error;
      }
      
      console.log("Electrodoméstico creado:", newData);
      return newData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      toast.success("Electrodoméstico creado exitosamente");
    }
  });
}

// Hook for updating appliances
export function useUpdateElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      console.log("Actualizando electrodoméstico:", id, data);
      
      const { data: updatedData, error } = await supabase
        .from('electrodomesticos')
        .update(data)
        .eq('elec_id', id)
        .select();
      
      if (error) {
        console.error("Error al actualizar electrodoméstico:", error);
        toast.error(`Error al actualizar electrodoméstico: ${error.message}`);
        throw error;
      }
      
      console.log("Electrodoméstico actualizado:", updatedData);
      return updatedData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      toast.success("Electrodoméstico actualizado exitosamente");
    }
  });
}

// Hook for deleting appliances (with cascade)
export function useDeleteElectrodomestico() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (elecId: number) => {
      console.log("Eliminando electrodoméstico con cascada:", elecId);
      
      // Usar la función de base de datos para eliminar con cascada
      const { error } = await supabase.rpc('delete_electrodomestico_cascade', {
        elec_id_param: elecId
      });
      
      if (error) {
        console.error("Error al eliminar electrodoméstico:", error);
        toast.error(`Error al eliminar electrodoméstico: ${error.message}`);
        throw error;
      }
      
      console.log("Electrodoméstico eliminado con cascada:", elecId);
      return elecId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones'] });
      queryClient.invalidateQueries({ queryKey: ['entregas'] });
      queryClient.invalidateQueries({ queryKey: ['reparacion_detalle'] });
      toast.success("Electrodoméstico y sus datos asociados eliminados exitosamente");
    }
  });
}

// Hook for clients
export function useClientes() {
  return useQuery({
    queryKey: ['clientes'],
    queryFn: async () => {
      console.log("Fetching clientes...");
      const { data, error } = await supabase
        .from('cliente')
        .select('*')
        .order('cli_nombre');
        
      if (error) {
        console.error("Error al obtener clientes:", error);
        toast.error(`Error al cargar clientes: ${error.message}`);
        throw error;
      }
      
      console.log("Clientes obtenidos:", data);
      return data;
    }
  });
}

// Hook for creating clients
export function useCreateCliente() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Creando cliente:", data);
      
      const createdBy = await getCurrentUserName();
      
      const { data: newData, error } = await supabase
        .from('cliente')
        .insert({ ...data, creado_por: createdBy })
        .select();
      
      if (error) {
        console.error("Error al crear cliente:", error);
        toast.error(`Error al crear cliente: ${error.message}`);
        throw error;
      }
      
      console.log("Cliente creado:", newData);
      return newData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      toast.success("Cliente creado exitosamente");
    }
  });
}

// Hook for updating clients
export function useUpdateCliente() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      console.log("Actualizando cliente:", id, data);
      
      const { data: updatedData, error } = await supabase
        .from('cliente')
        .update(data)
        .eq('cliente_id', id)
        .select();
      
      if (error) {
        console.error("Error al actualizar cliente:", error);
        toast.error(`Error al actualizar cliente: ${error.message}`);
        throw error;
      }
      
      console.log("Cliente actualizado:", updatedData);
      return updatedData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      toast.success("Cliente actualizado exitosamente");
    }
  });
}

// Hook for deleting clients (with cascade)
export function useDeleteCliente() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (clienteId: number) => {
      console.log("Eliminando cliente con todo su contenido:", clienteId);
      
      // Usar la función de base de datos para eliminar con cascada
      const { error } = await supabase.rpc('delete_cliente_cascade', {
        cliente_id_param: clienteId
      });
      
      if (error) {
        console.error("Error al eliminar cliente:", error);
        toast.error(`Error al eliminar cliente: ${error.message}`);
        throw error;
      }
      
      console.log("Cliente y todo su contenido eliminado:", clienteId);
      return clienteId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones'] });
      queryClient.invalidateQueries({ queryKey: ['entregas'] });
      queryClient.invalidateQueries({ queryKey: ['reparacion_detalle'] });
      toast.success("Cliente y todo su contenido eliminado exitosamente");
    }
  });
}

// Hook for deleting repairs
// Al eliminar una reparación, el trigger automáticamente restablecerá el estado del electrodoméstico
export function useDeleteReparacion() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (detalleId: number) => {
      console.log("Eliminando reparación (el estado del electrodoméstico se restablecerá):", detalleId);
      
      const { error } = await supabase
        .from('reparacion_detalle')
        .delete()
        .eq('detalle_id', detalleId);
      
      if (error) {
        console.error("Error al eliminar reparación:", error);
        toast.error(`Error al eliminar reparación: ${error.message}`);
        throw error;
      }
      
      console.log("Reparación eliminada y estado del electrodoméstico restablecido:", detalleId);
      return detalleId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reparaciones'] });
      queryClient.invalidateQueries({ queryKey: ['reparaciones_con_estado'] });
      queryClient.invalidateQueries({ queryKey: ['reparacion_detalle'] });
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      toast.success("Reparación eliminada y estado del electrodoméstico restablecido");
    }
  });
}

// Hook for deleting deliveries
// Al eliminar una entrega, el trigger automáticamente restablecerá el estado del electrodoméstico
// y los abonos asociados se eliminarán en cascada
export function useDeleteEntrega() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (entregaId: number) => {
      console.log("Eliminando entrega (el estado del electrodoméstico se restablecerá):", entregaId);
      
      const { error } = await supabase
        .from('entregas')
        .delete()
        .eq('entrega_id', entregaId);
      
      if (error) {
        console.error("Error al eliminar entrega:", error);
        toast.error(`Error al eliminar entrega: ${error.message}`);
        throw error;
      }
      
      console.log("Entrega eliminada y estado del electrodoméstico restablecido:", entregaId);
      return entregaId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entregas'] });
      queryClient.invalidateQueries({ queryKey: ['entregas_individuales'] });
      queryClient.invalidateQueries({ queryKey: ['entregas_con_estado_pago'] });
      queryClient.invalidateQueries({ queryKey: ['electrodomesticos_simplificados'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-supabase'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-enhanced'] });
      queryClient.invalidateQueries({ queryKey: ['abonos'] });
      toast.success("Entrega eliminada, abonos eliminados y estado del electrodoméstico restablecido");
    }
  });
}

// Hook for complete repairs view (using the new simplified view)
export function useReparacionesCompletas() {
  return useQuery({
    queryKey: ['reparaciones_completas'],
    queryFn: async () => {
      console.log("Fetching reparaciones completas...");
      
      const { data, error } = await supabase
        .from('vista_reparaciones_completas')
        .select('*')
        .order('rep_fecha_inicio', { ascending: false });
      
      if (error) {
        console.error("Error al obtener reparaciones completas:", error);
        toast.error(`Error al cargar reparaciones: ${error.message}`);
        throw error;
      }
      
      console.log("Reparaciones completas obtenidas:", data);
      return data || [];
    }
  });
}

// Hook for low stock products (using the new simplified view)
export function useProductosStockBajoSimplificado() {
  return useQuery({
    queryKey: ['productos_stock_bajo_simplificado'],
    queryFn: async () => {
      console.log("Fetching productos con stock bajo...");
      
      const { data, error } = await supabase
        .from('vista_stock_bajo')
        .select('*')
        .order('producto_nombre');
      
      if (error) {
        console.error("Error al obtener productos con stock bajo:", error);
        toast.error(`Error al cargar productos con stock bajo: ${error.message}`);
        throw error;
      }
      
      console.log("Productos con stock bajo obtenidos:", data);
      return data;
    }
  });
}

// Hook to create simplified repair detail
export function useCreateReparacionDetalleSimplificado() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Creando detalle de reparación simplificado:", data);
      
      const { data: newData, error } = await supabase
        .from('reparacion_detalle')
        .insert(data)
        .select();
      
      if (error) {
        console.error("Error al crear detalle de reparación:", error);
        toast.error(`Error al crear reparación: ${error.message}`);
        throw error;
      }
      
      console.log("Detalle de reparación creado:", newData);
      return newData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reparaciones_completas'] });
      queryClient.invalidateQueries({ queryKey: ['productos_simplificados'] });
      toast.success("Reparación registrada exitosamente");
    }
  });
}

// Hook to update user role
export function useUpdateUsuarioRol() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ usuarioId, rol }: { usuarioId: number; rol: string }) => {
      console.log("Actualizando rol de usuario:", usuarioId, rol);
      
      const { data, error } = await supabase
        .from('usuarios')
        .update({ rol })
        .eq('usuario_id', usuarioId)
        .select();
      
      if (error) {
        console.error("Error al actualizar rol:", error);
        toast.error(`Error al actualizar rol: ${error.message}`);
        throw error;
      }
      
      console.log("Rol actualizado:", data);
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['tecnicos'] });
      toast.success("Rol actualizado exitosamente");
    }
  });
}
