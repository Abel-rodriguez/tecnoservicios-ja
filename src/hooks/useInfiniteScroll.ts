import { useInfiniteQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface UseInfiniteScrollOptions {
  queryKey: string[];
  table: string;
  select?: string;
  orderBy?: { column: string; ascending?: boolean };
  filters?: Array<{ column: string; operator: string; value: any }>;
  pageSize?: number;
  searchTerm?: string;
  searchColumns?: string[];
}

export function useInfiniteScroll({
  queryKey,
  table,
  select = '*',
  orderBy = { column: 'created_at', ascending: false },
  filters = [],
  pageSize = 20,
  searchTerm = '',
  searchColumns = []
}: UseInfiniteScrollOptions) {
  return useInfiniteQuery({
    queryKey: [...queryKey, searchTerm, JSON.stringify(filters)],
    queryFn: async ({ pageParam = 0 }) => {
      let query: any = supabase
        .from(table as any)
        .select(select, { count: 'exact' });

      // Apply filters
      filters.forEach(filter => {
        if (filter.operator === 'eq') {
          query = query.eq(filter.column, filter.value);
        } else if (filter.operator === 'ilike' && filter.value) {
          query = query.ilike(filter.column, `%${filter.value}%`);
        }
      });

      // Apply search if provided
      if (searchTerm && searchColumns.length > 0) {
        const orConditions = searchColumns
          .map(col => `${col}.ilike.%${searchTerm}%`)
          .join(',');
        query = query.or(orConditions);
      }

      // Apply ordering
      query = query.order(orderBy.column, { ascending: orderBy.ascending ?? false });

      // Apply pagination
      const from = pageParam * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      return {
        data: data || [],
        count: count || 0,
        nextPage: data && data.length === pageSize ? pageParam + 1 : undefined
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
