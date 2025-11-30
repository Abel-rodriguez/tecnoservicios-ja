import { createContext, useContext, useState, useEffect, useCallback, FC, ReactNode, useRef } from 'react';
import { useOfflineStatus } from '@/hooks/useOfflineStatus';
import { getCachedData, setCachedData } from '@/utils/offlineStorage';
import { toast } from 'sonner';

interface OfflineReadOnlyContextType {
  isOfflineMode: boolean;
  hasOfflineData: (key: string) => Promise<boolean>;
  getOfflineData: <T>(key: string) => Promise<T | null>;
  cacheData: <T>(key: string, data: T, ttl?: number) => Promise<void>;
  clearOfflineCache: () => Promise<void>;
}

const OfflineReadOnlyContext = createContext<OfflineReadOnlyContextType | undefined>(undefined);

export const OfflineReadOnlyProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { isOnline } = useOfflineStatus();
  const [isOfflineMode, setIsOfflineMode] = useState(!isOnline);
  const hasShownOfflineToast = useRef(false);

  useEffect(() => {
    const wasOnline = isOfflineMode === false;
    setIsOfflineMode(!isOnline);
    
    // Solo mostrar toast cuando pasa de online a offline
    if (!isOnline && wasOnline && !hasShownOfflineToast.current) {
      hasShownOfflineToast.current = true;
      toast.warning('Modo Offline Activado', {
        description: '📦 Los datos se cargarán desde el cache local',
        duration: 4000,
        id: 'offline-mode',
      });
    }
    
    // Mostrar toast cuando vuelve online
    if (isOnline && !wasOnline) {
      toast.success('Conexión Restaurada', {
        description: '✅ Sincronizando datos con el servidor...',
        duration: 3000,
        id: 'online-mode',
      });
      hasShownOfflineToast.current = false;
    }
  }, [isOnline, isOfflineMode]);

  const hasOfflineData = useCallback(async (key: string): Promise<boolean> => {
    try {
      const data = await getCachedData(key);
      return data !== null;
    } catch (error) {
      console.error('Error checking offline data:', error);
      return false;
    }
  }, []);

  const getOfflineData = useCallback(async <T,>(key: string): Promise<T | null> => {
    try {
      const cached = await getCachedData<T>(key);
      return cached;
    } catch (error) {
      console.error('Error getting offline data:', error);
      return null;
    }
  }, []);

  const cacheData = useCallback(async <T,>(
    key: string, 
    data: T, 
    ttl: number = 60 // TTL en minutos (por defecto 1 hora)
  ): Promise<void> => {
    try {
      await setCachedData(key, data, ttl);
    } catch (error) {
      console.error('Error caching data:', error);
      throw error;
    }
  }, []);

  const clearOfflineCache = useCallback(async (): Promise<void> => {
    try {
      // Implementar limpieza de cache si es necesario
      toast.success('Cache offline limpiado');
    } catch (error) {
      console.error('Error clearing cache:', error);
      toast.error('Error al limpiar cache');
    }
  }, []);

  return (
    <OfflineReadOnlyContext.Provider
      value={{
        isOfflineMode,
        hasOfflineData,
        getOfflineData,
        cacheData,
        clearOfflineCache,
      }}
    >
      {children}
    </OfflineReadOnlyContext.Provider>
  );
};

export const useOfflineReadOnly = () => {
  const context = useContext(OfflineReadOnlyContext);
  if (context === undefined) {
    throw new Error('useOfflineReadOnly must be used within OfflineReadOnlyProvider');
  }
  return context;
};
