
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook para obtener categorías de inventario
export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: async () => {
      console.log("Fetching categorías...");
      const { data, error } = await supabase
        .from('categorias_inventario')
        .select('*')
        .order('categoria_nombre');
        
      if (error) {
        console.error("Error al obtener categorías:", error);
        toast.error(`Error al cargar categorías: ${error.message}`);
        throw error;
      }
      
      console.log("Categorías obtenidas:", data);
      return data;
    }
  });
}

// Hook para obtener productos de inventario
export function useProductos(categoriaId?: number) {
  return useQuery({
    queryKey: ['productos', categoriaId],
    queryFn: async () => {
      console.log("Fetching productos...", categoriaId);
      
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

// Hook para crear un nuevo producto
export function useCreateProducto() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (productoData: any) => {
      console.log("Creando producto:", productoData);
      
      const { data, error } = await supabase
        .from('productos_inventario')
        .insert(productoData)
        .select();
      
      if (error) {
        console.error("Error al crear producto:", error);
        toast.error(`Error al crear producto: ${error.message}`);
        throw error;
      }
      
      console.log("Producto creado:", data);
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
    }
  });
}

// Hook para actualizar un producto
export function useUpdateProducto() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      console.log("Actualizando producto:", id, data);
      
      // Limpiar los datos para asegurar que no hay valores undefined
      const cleanData = Object.fromEntries(
        Object.entries(data).filter(([_, value]) => value !== undefined)
      );
      
      // Si codigo_producto está vacío, establecerlo como null
      if (cleanData.codigo_producto === '') {
        cleanData.codigo_producto = null;
      }
      
      const { data: updatedData, error } = await supabase
        .from('productos_inventario')
        .update(cleanData)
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
      queryClient.invalidateQueries({ queryKey: ['productos'] });
    }
  });
}

// Hook para eliminar un producto
export function useDeleteProducto() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      console.log("Eliminando producto:", id);
      
      // En lugar de eliminar físicamente, marcamos como inactivo
      const { error } = await supabase
        .from('productos_inventario')
        .update({ activo: false })
        .eq('producto_id', id);
      
      if (error) {
        console.error("Error al eliminar producto:", error);
        toast.error(`Error al eliminar producto: ${error.message}`);
        throw error;
      }
      
      console.log("Producto eliminado exitosamente");
      return true;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
    }
  });
}

// Hook para obtener productos con stock bajo
export function useProductosStockBajo() {
  return useQuery({
    queryKey: ['productos-stock-bajo'],
    queryFn: async () => {
      console.log("Fetching productos con stock bajo...");
      
      const { data, error } = await supabase
        .from('productos_inventario')
        .select(`
          *,
          categorias_inventario:categoria_id (
            categoria_nombre
          )
        `)
        .eq('activo', true)
        .filter('stock_actual', 'lte', 'stock_minimo')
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

// Hook para crear una categoría
export function useCreateCategoria() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (categoriaData: any) => {
      console.log("Creando categoría:", categoriaData);
      
      const { data, error } = await supabase
        .from('categorias_inventario')
        .insert(categoriaData)
        .select();
      
      if (error) {
        console.error("Error al crear categoría:", error);
        toast.error(`Error al crear categoría: ${error.message}`);
        throw error;
      }
      
      console.log("Categoría creada:", data);
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
    }
  });
}

// Hook para actualizar una categoría
export function useUpdateCategoria() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      console.log("Actualizando categoría:", id, data);
      
      const { data: updatedData, error } = await supabase
        .from('categorias_inventario')
        .update(data)
        .eq('categoria_id', id)
        .select();
      
      if (error) {
        console.error("Error al actualizar categoría:", error);
        toast.error(`Error al actualizar categoría: ${error.message}`);
        throw error;
      }
      
      console.log("Categoría actualizada:", updatedData);
      return updatedData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
    }
  });
}

// Hook para eliminar una categoría
export function useDeleteCategoria() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      console.log("Eliminando categoría:", id);
      
      const { error } = await supabase
        .from('categorias_inventario')
        .delete()
        .eq('categoria_id', id);
      
      if (error) {
        console.error("Error al eliminar categoría:", error);
        toast.error(`Error al eliminar categoría: ${error.message}`);
        throw error;
      }
      
      console.log("Categoría eliminada exitosamente");
      return true;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
    }
  });
}

// Hook unificado para manejar datos de inventario
export function useInventoryData() {
  const categorias = useCategorias();
  const productos = useProductos();
  const createProduct = useCreateProducto();
  const updateProductMutation = useUpdateProducto();
  const deleteProduct = useDeleteProducto();

  // Wrapper function to handle the update product with proper parameters
  const updateProduct = async (id: number, data: any) => {
    return updateProductMutation.mutateAsync({ id, data });
  };

  return {
    categorias: categorias.data,
    productos: productos.data,
    isLoading: categorias.isLoading || productos.isLoading,
    error: categorias.error || productos.error,
    createProduct: createProduct.mutateAsync,
    updateProduct,
    deleteProduct: deleteProduct.mutateAsync
  };
}
