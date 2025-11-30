
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Utility function to handle Supabase errors
const handleSupabaseError = (error: any): string => {
  if (error?.message) {
    return error.message;
  }
  return 'Error desconocido';
};

// Tipos para los operadores de filtro
type FilterOperator = 'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'like' | 'ilike' | 'in';

// Tipos para las opciones de consulta
interface SupabaseQueryOptions {
  select?: string;
  filter?: Array<{
    column: string;
    operator: FilterOperator;
    value: any;
  }>;
  orderBy?: {
    column: string;
    ascending?: boolean;
  };
  limit?: number;
  range?: [number, number];
  single?: boolean;
  relationships?: string;
}

/**
 * Hook genérico para consultas a Supabase
 * @param key Clave para React Query
 * @param table Nombre de la tabla
 * @param options Opciones de consulta
 * @param queryOptions Opciones adicionales para React Query
 */
export function useSupabaseQuery<T = any>(
  key: string | string[],
  table: string,
  options: SupabaseQueryOptions = {},
  queryOptions?: Omit<UseQueryOptions<T, Error, T>, 'queryKey' | 'queryFn'>
) {
  const queryKey = Array.isArray(key) ? key : [key];
  
  return useQuery<T, Error>({
    queryKey,
    queryFn: async () => {
      try {
        console.log(`Querying table: ${table}`);
        
        // Iniciar la consulta seleccionando los campos necesarios
        const selectQuery = options.select || '*';
        
        // Build the query dynamically
        let query = supabase.from(table as any).select(selectQuery);
        
        // Aplicar filtros si existen
        if (options.filter && options.filter.length > 0) {
          options.filter.forEach(f => {
            switch (f.operator) {
              case 'eq':
                query = query.eq(f.column, f.value);
                break;
              case 'neq':
                query = query.neq(f.column, f.value);
                break;
              case 'gt':
                query = query.gt(f.column, f.value);
                break;
              case 'lt':
                query = query.lt(f.column, f.value);
                break;
              case 'gte':
                query = query.gte(f.column, f.value);
                break;
              case 'lte':
                query = query.lte(f.column, f.value);
                break;
              case 'like':
                query = query.like(f.column, `%${f.value}%`);
                break;
              case 'ilike':
                query = query.ilike(f.column, `%${f.value}%`);
                break;
              case 'in':
                query = query.in(f.column, Array.isArray(f.value) ? f.value : [f.value]);
                break;
              default:
                query = query.eq(f.column, f.value);
            }
          });
        }
        
        // Ordenar si es necesario
        if (options.orderBy) {
          query = query.order(
            options.orderBy.column, 
            { ascending: options.orderBy.ascending ?? true }
          );
        }
        
        // Limitar resultados si es necesario
        if (options.limit) {
          query = query.limit(options.limit);
        }
        
        // Aplicar rango si es necesario
        if (options.range) {
          query = query.range(options.range[0], options.range[1]);
        }
        
        // Obtener un solo registro o todos
        const { data, error } = options.single 
          ? await query.single() 
          : await query;
          
        if (error) throw error;
        
        return data as T;
      } catch (error) {
        console.error(`Error en consulta a ${table}:`, error);
        const errorMessage = handleSupabaseError(error);
        toast.error(errorMessage);
        throw error;
      }
    },
    ...queryOptions
  });
}

// Hooks específicos para cada entidad
export function useClients(options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery('clients', 'cliente', {
    orderBy: { column: 'cli_nombre' }
  }, options);
}

export function useClient(id?: number, options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery(['client', id?.toString() || ''], 'cliente', {
    filter: id ? [{ column: 'cliente_id', operator: 'eq', value: id }] : [],
    single: true
  }, {
    enabled: !!id,
    ...options
  });
}

export function useClientEquipment(clientId?: number, options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery(
    ['clientEquipment', clientId?.toString() || ''], 
    'electrodomesticos',
    {
      filter: clientId ? [{ column: 'cliente_id', operator: 'eq', value: clientId }] : [],
      orderBy: { column: 'elec_nombre_obj' }
    },
    {
      enabled: !!clientId,
      ...options
    }
  );
}

export function useRepairs(options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery('repairs', 'reparacion', {
    select: `
      *,
      electrodomesticos:elec_id (*),
      cliente:cliente_id (*)
    `,
    orderBy: { column: 'rep_fecha_inicio', ascending: false }
  }, options);
}

export function useClientRepairs(clientId?: number, options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery(
    ['clientRepairs', clientId?.toString() || ''], 
    'reparacion',
    {
      select: `
        *,
        electrodomesticos:elec_id (*)
      `,
      filter: clientId ? [{ column: 'cliente_id', operator: 'eq', value: clientId }] : [],
      orderBy: { column: 'rep_fecha_inicio', ascending: false }
    },
    {
      enabled: !!clientId,
      ...options
    }
  );
}

export function useEstados(options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery('estados', 'estado_rep', {
    orderBy: { column: 'est_rep_id', ascending: true }
  }, options);
}

export function useTecnicos(options?: Omit<UseQueryOptions<any, Error, any>, 'queryKey' | 'queryFn'>) {
  return useSupabaseQuery('tecnicos', 'tecnico', {
    filter: [{ column: 'tec_activo', operator: 'eq', value: true }],
    orderBy: { column: 'tec_nombre' }
  }, options);
}
