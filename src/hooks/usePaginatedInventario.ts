import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

const PAGE_SIZE = 12;

export function usePaginatedInventario(
  searchTerm: string = '', 
  categoryId?: number, 
  showLowStockOnly: boolean = false,
  sortBy: string = 'nombre',
  currentPage: number = 1
) {
  return useQuery({
    queryKey: ['inventario-paginated', searchTerm, categoryId, showLowStockOnly, sortBy, currentPage],
    queryFn: async () => {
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
        .eq('activo', true);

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

      // Apply sorting
      switch (sortBy) {
        case 'nombre':
          query = query.order('producto_nombre', { ascending: true });
          break;
        case 'nombre_desc':
          query = query.order('producto_nombre', { ascending: false });
          break;
        case 'precio_desc':
          query = query.order('precio', { ascending: false });
          break;
        case 'precio_asc':
          query = query.order('precio', { ascending: true });
          break;
        case 'stock_desc':
          query = query.order('stock_actual', { ascending: false });
          break;
        case 'stock_asc':
          query = query.order('stock_actual', { ascending: true });
          break;
        case 'categoria':
          // Category sorting will be handled after data fetch due to join
          query = query.order('producto_nombre', { ascending: true });
          break;
        default:
          query = query.order('producto_nombre', { ascending: true });
      }

      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      let filteredData = data || [];
      
      // Apply low stock filter in client since we can't compare columns in Supabase filters
      if (showLowStockOnly) {
        filteredData = filteredData.filter((product: any) => 
          product.stock_actual <= product.stock_minimo
        );
      }

      // Client-side sort by category if needed
      if (sortBy === 'categoria') {
        filteredData = [...filteredData].sort((a: any, b: any) => 
          (a.categoria?.categoria_nombre || '').localeCompare(b.categoria?.categoria_nombre || '')
        );
      }

      return {
        data: filteredData,
        count: showLowStockOnly ? filteredData.length : (count || 0),
        totalPages: Math.ceil((showLowStockOnly ? filteredData.length : (count || 0)) / PAGE_SIZE),
      };
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
}

export function useInventarioStats() {
  return useQuery({
    queryKey: ['inventario-stats'],
    queryFn: async () => {
      const { count: totalCount } = await supabase
        .from('productos_inventario')
        .select('producto_id', { count: 'exact', head: true })
        .eq('activo', true);

      const { data: lowStockData } = await supabase
        .from('productos_inventario')
        .select('producto_id, stock_actual, stock_minimo')
        .eq('activo', true);
      
      const lowStockCount = lowStockData?.filter(p => p.stock_actual <= p.stock_minimo).length || 0;
      const outOfStockCount = lowStockData?.filter(p => p.stock_actual === 0).length || 0;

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
