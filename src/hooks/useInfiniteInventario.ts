import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 36; // 3 páginas de 12 registros

export function useInfiniteInventario(searchTerm: string = '', categoryId?: number, showLowStockOnly: boolean = false) {
  return useInfiniteQuery({
    queryKey: ['inventario-infinite', searchTerm, categoryId, showLowStockOnly],
    enabled: true,
    queryFn: async ({ pageParam = 0 }) => {
      let query = supabase
        .from('productos_inventario')
        .select(`
          producto_id,
          producto_nombre,
          descripcion,
          categoria_id,
          precio,
          stock_actual,
          stock_minimo,
          ubicacion,
          codigo_producto,
          lote,
          activo,
          fecha_vencimiento,
          creado_por,
          modificado_por,
          created_at,
          updated_at,
          categoria:categoria_id(
            categoria_id,
            categoria_nombre
          )
        `, { count: 'exact' })
        .eq('activo', true)
        .order('producto_nombre');

      // Apply category filter
      if (categoryId) {
        query = query.eq('categoria_id', categoryId);
      }

      // Apply progressive search filter with partial terms
      if (searchTerm && searchTerm.trim()) {
        const searchValue = searchTerm.trim();
        
        // Build search conditions
        const conditions = [
          `producto_nombre.ilike.%${searchValue}%`,
          `descripcion.ilike.%${searchValue}%`,
          `ubicacion.ilike.%${searchValue}%`
        ];
        
        // Add optional fields if they exist
        if (searchValue) {
          conditions.push(`codigo_producto.ilike.%${searchValue}%`);
          conditions.push(`lote.ilike.%${searchValue}%`);
        }
        
        // Use OR conditions to search across multiple fields
        query = query.or(conditions.join(','));
      }

      const from = pageParam * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      // Apply low stock filter server-side if needed
      let filteredData = data || [];
      if (showLowStockOnly) {
        filteredData = filteredData.filter((product: any) => 
          product.stock_actual <= product.stock_minimo
        );
      }

      return {
        data: filteredData,
        count: count || 0,
        nextPage: data && data.length === PAGE_SIZE ? pageParam + 1 : undefined,
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    gcTime: 1000 * 60 * 10,
  });
}


// Hook para estadísticas de inventario
export function useInventarioStats() {
  return useQuery({
    queryKey: ['inventario-stats'],
    queryFn: async () => {
      // Total products
      const { count: totalCount } = await supabase
        .from('productos_inventario')
        .select('producto_id', { count: 'exact', head: true })
        .eq('activo', true);

      // Low stock products
      const { data: lowStockData } = await supabase
        .from('productos_inventario')
        .select('producto_id, stock_actual, stock_minimo')
        .eq('activo', true);
      
      const lowStockCount = lowStockData?.filter(p => p.stock_actual <= p.stock_minimo).length || 0;
      const outOfStockCount = lowStockData?.filter(p => p.stock_actual === 0).length || 0;

      // Calculate total value
      const { data: allProducts } = await supabase
        .from('productos_inventario')
        .select('precio, stock_actual')
        .eq('activo', true);
      
      const totalValue = allProducts?.reduce((sum, p) => sum + (p.precio * p.stock_actual), 0) || 0;

      return {
        totalProducts: totalCount || 0,
        lowStock: lowStockCount,
        outOfStock: outOfStockCount,
        totalValue: totalValue,
      };
    },
    staleTime: 1000 * 60 * 10,
  });
}
