import { useEffect, useCallback } from 'react';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { useOfflineReadOnly } from '@/contexts/OfflineReadOnlyContext';

interface UseOfflineCacheOptions<T> {
  queryKey: string[];
  queryFn: () => Promise<T>;
  cacheKey: string;
  enabled?: boolean;
  staleTime?: number;
}

/**
 * Hook que maneja el cache offline automáticamente
 * Cuando está online, ejecuta la query normal y cachea los datos
 * Cuando está offline, intenta usar los datos cacheados
 */
export const useOfflineCache = <T>({
  queryKey,
  queryFn,
  cacheKey,
  enabled = true,
  staleTime = 5 * 60 * 1000, // 5 minutos por defecto
}: UseOfflineCacheOptions<T>): UseQueryResult<T> & { isUsingCache: boolean } => {
  const { isOfflineMode, getOfflineData, cacheData } = useOfflineReadOnly();

  // Query principal
  const query = useQuery<T>({
    queryKey,
    queryFn: async () => {
      // Si está offline, intentar cargar desde cache primero
      if (isOfflineMode) {
        const cachedData = await getOfflineData<T>(cacheKey);
        if (cachedData) {
          console.log('📦 Using cached data for:', cacheKey);
          return cachedData;
        }
        // Si no hay datos en cache y está offline, retornar array vacío o null
        console.warn('⚠️ No cached data available for:', cacheKey);
        return (Array.isArray(cachedData) ? [] : null) as T;
      }
      
      // Si está online, hacer la petición normal
      try {
        const data = await queryFn();
        // Cachear automáticamente cuando está online
        await cacheData(cacheKey, data);
        return data;
      } catch (error) {
        // Si falla estando online, intentar usar cache como fallback
        const cachedData = await getOfflineData<T>(cacheKey);
        if (cachedData) {
          console.log('📦 Using cached data as fallback for:', cacheKey);
          return cachedData;
        }
        throw error;
      }
    },
    enabled,
    staleTime,
    retry: isOfflineMode ? false : 3, // No reintentar si está offline
  });


  return {
    ...query,
    isUsingCache: isOfflineMode && !!query.data,
  };
};
