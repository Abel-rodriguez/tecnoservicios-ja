// Utilidades para almacenamiento offline usando IndexedDB con compresión

import { compressToUTF16, decompressFromUTF16, getCompressionRatio, formatBytes } from './compression';

const DB_NAME = 'TecnoServiciosOfflineDB';
const DB_VERSION = 3; // Incrementado para incluir offlineOperations store
const PENDING_STORE = 'pendingRequests';
const CACHE_STORE = 'cachedData';
const OPERATIONS_STORE = 'offlineOperations';

export interface PendingRequest {
  id: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string | null;
  timestamp: number;
  retries: number;
}

export interface CachedData {
  key: string;
  data: string; // Ahora almacena datos comprimidos
  timestamp: number;
  expiresAt: number;
  compressed: boolean; // Flag para indicar si está comprimido
  originalSize?: number; // Tamaño original para estadísticas
  compressedSize?: number; // Tamaño comprimido para estadísticas
}

// Inicializar la base de datos
export const initOfflineDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Store para peticiones pendientes
      if (!db.objectStoreNames.contains(PENDING_STORE)) {
        const pendingStore = db.createObjectStore(PENDING_STORE, { keyPath: 'id' });
        pendingStore.createIndex('timestamp', 'timestamp', { unique: false });
      }

      // Store para datos cacheados
      if (!db.objectStoreNames.contains(CACHE_STORE)) {
        const cacheStore = db.createObjectStore(CACHE_STORE, { keyPath: 'key' });
        cacheStore.createIndex('expiresAt', 'expiresAt', { unique: false });
      }

      // Store para operaciones offline
      if (!db.objectStoreNames.contains(OPERATIONS_STORE)) {
        const opsStore = db.createObjectStore(OPERATIONS_STORE, { keyPath: 'id' });
        opsStore.createIndex('table', 'table', { unique: false });
        opsStore.createIndex('timestamp', 'timestamp', { unique: false });
        opsStore.createIndex('synced', 'synced', { unique: false });
      }
    };
  });
};

// Agregar petición pendiente
export const addPendingRequest = async (request: Omit<PendingRequest, 'id' | 'timestamp' | 'retries'>): Promise<void> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([PENDING_STORE], 'readwrite');
  const store = transaction.objectStore(PENDING_STORE);

  const pendingRequest: PendingRequest = {
    id: crypto.randomUUID(),
    ...request,
    timestamp: Date.now(),
    retries: 0,
  };

  return new Promise((resolve, reject) => {
    const addRequest = store.add(pendingRequest);
    addRequest.onsuccess = () => resolve();
    addRequest.onerror = () => reject(addRequest.error);
  });
};

// Obtener todas las peticiones pendientes
export const getPendingRequests = async (): Promise<PendingRequest[]> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([PENDING_STORE], 'readonly');
  const store = transaction.objectStore(PENDING_STORE);

  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
};

// Eliminar petición pendiente
export const removePendingRequest = async (id: string): Promise<void> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([PENDING_STORE], 'readwrite');
  const store = transaction.objectStore(PENDING_STORE);

  return new Promise((resolve, reject) => {
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

// Limpiar peticiones antiguas (más de 7 días)
export const cleanOldPendingRequests = async (): Promise<void> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([PENDING_STORE], 'readwrite');
  const store = transaction.objectStore(PENDING_STORE);
  const index = store.index('timestamp');

  const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);

  return new Promise((resolve, reject) => {
    const request = index.openCursor(IDBKeyRange.upperBound(sevenDaysAgo));
    
    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      } else {
        resolve();
      }
    };
    
    request.onerror = () => reject(request.error);
  });
};

// Cachear datos con compresión automática
export const setCachedData = async (key: string, data: any, ttlMinutes: number = 60): Promise<void> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([CACHE_STORE], 'readwrite');
  const store = transaction.objectStore(CACHE_STORE);

  try {
    // Comprimir datos
    const compressedData = compressToUTF16(data);
    const originalSize = JSON.stringify(data).length;
    const compressedSize = compressedData.length;
    const ratio = getCompressionRatio(data, compressedData);

    console.log(`📦 Cache compression: ${formatBytes(originalSize)} → ${formatBytes(compressedSize)} (${ratio}% saved)`);

    const cachedData: CachedData = {
      key,
      data: compressedData,
      timestamp: Date.now(),
      expiresAt: Date.now() + (ttlMinutes * 60 * 1000),
      compressed: true,
      originalSize,
      compressedSize,
    };

    return new Promise((resolve, reject) => {
      const request = store.put(cachedData);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error('Error caching data:', error);
    throw error;
  }
};

// Obtener datos cacheados con descompresión automática
export const getCachedData = async <T = any>(key: string): Promise<T | null> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([CACHE_STORE], 'readonly');
  const store = transaction.objectStore(CACHE_STORE);

  return new Promise((resolve, reject) => {
    const request = store.get(key);
    
    request.onsuccess = () => {
      const result = request.result as CachedData | undefined;
      
      if (!result) {
        resolve(null);
        return;
      }

      // Verificar si expiró
      if (Date.now() > result.expiresAt) {
        // Eliminar dato expirado
        const deleteTransaction = db.transaction([CACHE_STORE], 'readwrite');
        const deleteStore = deleteTransaction.objectStore(CACHE_STORE);
        deleteStore.delete(key);
        resolve(null);
        return;
      }

      try {
        // Descomprimir si está comprimido
        if (result.compressed) {
          const decompressedData = decompressFromUTF16<T>(result.data);
          resolve(decompressedData);
        } else {
          // Datos antiguos sin comprimir
          resolve(result.data as T);
        }
      } catch (error) {
        console.error('Error decompressing cached data:', error);
        // Eliminar dato corrupto
        const deleteTransaction = db.transaction([CACHE_STORE], 'readwrite');
        const deleteStore = deleteTransaction.objectStore(CACHE_STORE);
        deleteStore.delete(key);
        resolve(null);
      }
    };
    
    request.onerror = () => reject(request.error);
  });
};

// Limpiar datos cacheados expirados
export const cleanExpiredCache = async (): Promise<void> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([CACHE_STORE], 'readwrite');
  const store = transaction.objectStore(CACHE_STORE);
  const index = store.index('expiresAt');

  const now = Date.now();

  return new Promise((resolve, reject) => {
    const request = index.openCursor(IDBKeyRange.upperBound(now));
    
    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      } else {
        resolve();
      }
    };
    
    request.onerror = () => reject(request.error);
  });
};

// Limpiar toda la cache
export const clearAllCache = async (): Promise<void> => {
  const db = await initOfflineDB();
  const transaction = db.transaction([CACHE_STORE, PENDING_STORE], 'readwrite');
  
  return Promise.all([
    new Promise<void>((resolve, reject) => {
      const request = transaction.objectStore(CACHE_STORE).clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    }),
    new Promise<void>((resolve, reject) => {
      const request = transaction.objectStore(PENDING_STORE).clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    }),
  ]).then(() => undefined);
};

// Obtener estadísticas de almacenamiento incluyendo compresión
export const getStorageStats = async () => {
  const pendingRequests = await getPendingRequests();
  
  // Obtener estadísticas de cache
  const db = await initOfflineDB();
  const transaction = db.transaction([CACHE_STORE], 'readonly');
  const store = transaction.objectStore(CACHE_STORE);

  return new Promise<{
    pendingCount: number;
    oldestPending: Date | null;
    cacheCount: number;
    totalOriginalSize: number;
    totalCompressedSize: number;
    compressionRatio: number;
    spaceSaved: string;
  }>((resolve, reject) => {
    const request = store.getAll();
    
    request.onsuccess = () => {
      const cachedItems = request.result as CachedData[];
      
      let totalOriginalSize = 0;
      let totalCompressedSize = 0;
      
      cachedItems.forEach(item => {
        totalOriginalSize += item.originalSize || 0;
        totalCompressedSize += item.compressedSize || 0;
      });
      
      const compressionRatio = totalOriginalSize > 0 
        ? Math.round(((totalOriginalSize - totalCompressedSize) / totalOriginalSize) * 10000) / 100
        : 0;
      
      resolve({
        pendingCount: pendingRequests.length,
        oldestPending: pendingRequests.length > 0 
          ? new Date(Math.min(...pendingRequests.map(r => r.timestamp)))
          : null,
        cacheCount: cachedItems.length,
        totalOriginalSize,
        totalCompressedSize,
        compressionRatio,
        spaceSaved: formatBytes(totalOriginalSize - totalCompressedSize),
      });
    };
    
    request.onerror = () => reject(request.error);
  });
};
