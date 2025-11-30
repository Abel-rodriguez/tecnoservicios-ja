
import { QueryClient } from '@tanstack/react-query';

// Configuración ultra-optimizada con cache agresivo
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache largo para evitar refetches constantes
      staleTime: 1000 * 60 * 5, // 5 minutos
      gcTime: 1000 * 60 * 15, // 15 minutos en memoria
      // Sin retry automático para respuesta rápida
      retry: 0,
      // Desactivar refetches automáticos
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      refetchOnMount: false,
    },
    mutations: {
      retry: 1,
      retryDelay: 500,
    },
  },
});

// Configurar manejo global de errores más robusto
queryClient.setMutationDefaults(['default'], {
  onError: (error) => {
    console.error('❌ Mutation error:', error);
  },
});

// Función para limpiar cache cuando sea necesario
export const clearQueryCache = () => {
  queryClient.clear();
  console.log('🔄 Query cache cleared');
};

// Función para invalidar queries específicas
export const invalidateQueries = (queryKey: string[]) => {
  queryClient.invalidateQueries({ queryKey });
  console.log('🔄 Invalidated queries:', queryKey);
};
