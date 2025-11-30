import { useQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import { useOfflineReadOnly } from '@/contexts/OfflineReadOnlyContext';
import { useEffect } from 'react';

interface UseOfflineReadyQueryOptions<T> extends Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'> {
  queryKey: any[];
  queryFn: () => Promise<T>;
  cacheKey: string;
  offlineEnabled?: boolean;
}

/**
 * Hook que envuelve useQuery para agregar soporte offline automático
 * - Cachea datos automáticamente cuando está online
 * - Retorna datos cacheados cuando está offline
 * - Muestra indicadores de estado de cache
 */
export const useOfflineReadyQuery = <T>({
  queryKey,
  queryFn,
  cacheKey,
  offlineEnabled = true,
  ...options
}: UseOfflineReadyQueryOptions<T>): UseQueryResult<T> & { isUsingCache: boolean } => {
  const { isOfflineMode, getOfflineData, cacheData } = useOfflineReadOnly();

  // Query principal con lógica de offline
  const query = useQuery<T>({
    queryKey,
    queryFn: async () => {
      // Si está offline, intentar cargar desde cache
      if (isOfflineMode && offlineEnabled) {
        const cachedData = await getOfflineData<T>(cacheKey);
        if (cachedData) {
          console.log('📦 [Offline] Using cached data for:', cacheKey);
          return cachedData;
        }
        console.warn('⚠️ [Offline] No cached data available for:', cacheKey);
        // Retornar array vacío para listas, null para objetos individuales
        return (Array.isArray(cachedData) ? [] : null) as T;
      }
      
      // Si está online, hacer la petición normal
      try {
        const data = await queryFn();
        // Cachear automáticamente cuando está online
        if (offlineEnabled) {
          await cacheData(cacheKey, data, 60); // 1 hora TTL por defecto
          console.log('💾 [Online] Cached data for:', cacheKey);
        }
        return data;
      } catch (error) {
        // Si falla estando online, intentar usar cache como fallback
        if (offlineEnabled) {
          const cachedData = await getOfflineData<T>(cacheKey);
          if (cachedData) {
            console.log('📦 [Fallback] Using cached data for:', cacheKey);
            return cachedData;
          }
        }
        throw error;
      }
    },
    ...options,
    retry: isOfflineMode ? false : (options.retry ?? 1),
    staleTime: options.staleTime ?? 5 * 60 * 1000, // 5 minutos
    gcTime: options.gcTime ?? 10 * 60 * 1000, // 10 minutos
  });

  // Cachear datos cuando cambian (backup adicional)
  useEffect(() => {
    if (query.data && !isOfflineMode && offlineEnabled) {
      cacheData(cacheKey, query.data, 60).catch(err => {
        console.error('Error caching data:', err);
      });
    }
  }, [query.data, isOfflineMode, cacheKey, cacheData, offlineEnabled]);

  return {
    ...query,
    isUsingCache: isOfflineMode && !!query.data && offlineEnabled,
  };
};
