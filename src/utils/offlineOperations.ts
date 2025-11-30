// Utilidades para operaciones CRUD offline con versionado y compresión

import { 
  initOfflineDB, 
  addPendingRequest,
  getCachedData,
  setCachedData,
} from './offlineStorage';
import { 
  createDataSnapshot, 
  generateDataHash,
  DataVersion,
} from './conflictResolution';
import { compressToUTF16, decompressFromUTF16 } from './compression';

export type OperationType = 'CREATE' | 'UPDATE' | 'DELETE';

export interface OfflineOperation {
  id: string;
  type: OperationType;
  table: string;
  recordId: string | number;
  data: string; // Datos comprimidos
  localVersion: DataVersion;
  timestamp: number;
  synced: boolean;
  retries: number;
  compressed: boolean; // Flag de compresión
}

const OPERATIONS_STORE = 'offlineOperations';

// Inicializar store de operaciones
async function ensureOperationsStore() {
  const db = await initOfflineDB();
  
  return new Promise<IDBDatabase>((resolve, reject) => {
    if (db.objectStoreNames.contains(OPERATIONS_STORE)) {
      resolve(db);
      return;
    }

    db.close();
    const request = indexedDB.open(db.name, db.version + 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const upgradeDb = (event.target as IDBOpenDBRequest).result;
      if (!upgradeDb.objectStoreNames.contains(OPERATIONS_STORE)) {
        const store = upgradeDb.createObjectStore(OPERATIONS_STORE, { keyPath: 'id' });
        store.createIndex('table', 'table', { unique: false });
        store.createIndex('timestamp', 'timestamp', { unique: false });
        store.createIndex('synced', 'synced', { unique: false });
      }
    };
  });
}

// Crear operación offline con compresión
export async function createOfflineOperation(
  type: OperationType,
  table: string,
  recordId: string | number,
  data: any
): Promise<OfflineOperation> {
  // Comprimir datos
  const compressedData = compressToUTF16(data);
  
  const operation: OfflineOperation = {
    id: crypto.randomUUID(),
    type,
    table,
    recordId,
    data: compressedData,
    localVersion: createDataSnapshot(data, 1),
    timestamp: Date.now(),
    synced: false,
    retries: 0,
    compressed: true,
  };

  const db = await ensureOperationsStore();
  const transaction = db.transaction([OPERATIONS_STORE], 'readwrite');
  const store = transaction.objectStore(OPERATIONS_STORE);

  return new Promise((resolve, reject) => {
    const request = store.add(operation);
    request.onsuccess = () => {
      console.log('✓ Offline operation created (compressed):', type, table, recordId);
      resolve(operation);
    };
    request.onerror = () => reject(request.error);
  });
}

// Obtener todas las operaciones pendientes con descompresión
export async function getPendingOperations(): Promise<OfflineOperation[]> {
  const db = await ensureOperationsStore();
  const transaction = db.transaction([OPERATIONS_STORE], 'readonly');
  const store = transaction.objectStore(OPERATIONS_STORE);

  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => {
      const operations = (request.result || []) as OfflineOperation[];
      // Filtrar solo las no sincronizadas y descomprimir
      const pendingOps = operations
        .filter((op: OfflineOperation) => !op.synced)
        .map((op: OfflineOperation) => {
          try {
            // Descomprimir datos si están comprimidos
            if (op.compressed) {
              return {
                ...op,
                data: decompressFromUTF16(op.data),
              };
            }
            return op;
          } catch (error) {
            console.error('Error decompressing operation:', error);
            return op;
          }
        });
      resolve(pendingOps);
    };
    request.onerror = () => reject(request.error);
  });
}

// Marcar operación como sincronizada
export async function markOperationSynced(operationId: string): Promise<void> {
  const db = await ensureOperationsStore();
  const transaction = db.transaction([OPERATIONS_STORE], 'readwrite');
  const store = transaction.objectStore(OPERATIONS_STORE);

  return new Promise((resolve, reject) => {
    const getRequest = store.get(operationId);
    
    getRequest.onsuccess = () => {
      const operation = getRequest.result;
      if (operation) {
        operation.synced = true;
        const putRequest = store.put(operation);
        putRequest.onsuccess = () => resolve();
        putRequest.onerror = () => reject(putRequest.error);
      } else {
        resolve();
      }
    };
    
    getRequest.onerror = () => reject(getRequest.error);
  });
}

// Eliminar operación
export async function deleteOperation(operationId: string): Promise<void> {
  const db = await ensureOperationsStore();
  const transaction = db.transaction([OPERATIONS_STORE], 'readwrite');
  const store = transaction.objectStore(OPERATIONS_STORE);

  return new Promise((resolve, reject) => {
    const request = store.delete(operationId);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// CREATE offline
export async function createOffline(
  table: string,
  data: any
): Promise<{ id: string; operation: OfflineOperation }> {
  const tempId = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Crear operación offline
  const operation = await createOfflineOperation('CREATE', table, tempId, data);
  
  // Cachear datos localmente
  const cacheKey = `${table}_${tempId}`;
  await setCachedData(cacheKey, data, 60 * 24 * 7); // 7 días

  return { id: tempId, operation };
}

// READ offline (con fallback a cache)
export async function readOffline<T = any>(
  table: string,
  id: string | number
): Promise<T | null> {
  const cacheKey = `${table}_${id}`;
  return await getCachedData<T>(cacheKey);
}

// UPDATE offline
export async function updateOffline(
  table: string,
  id: string | number,
  data: any
): Promise<OfflineOperation> {
  // Obtener versión actual de cache
  const cacheKey = `${table}_${id}`;
  const currentData = await getCachedData(cacheKey);
  
  // Incrementar versión
  const version = currentData ? (currentData.version || 1) + 1 : 1;
  const updatedData = { ...data, version };
  
  // Crear operación offline
  const operation = await createOfflineOperation('UPDATE', table, id, updatedData);
  
  // Actualizar cache
  await setCachedData(cacheKey, updatedData, 60 * 24 * 7);

  return operation;
}

// DELETE offline
export async function deleteOffline(
  table: string,
  id: string | number
): Promise<OfflineOperation> {
  const operation = await createOfflineOperation('DELETE', table, id, { deleted: true });
  
  // Marcar en cache como eliminado
  const cacheKey = `${table}_${id}`;
  await setCachedData(cacheKey, { deleted: true }, 60 * 24 * 7);

  return operation;
}

// Limpiar operaciones sincronizadas antiguas (más de 7 días)
export async function cleanOldOperations(): Promise<void> {
  const db = await ensureOperationsStore();
  const transaction = db.transaction([OPERATIONS_STORE], 'readwrite');
  const store = transaction.objectStore(OPERATIONS_STORE);
  const index = store.index('timestamp');

  const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);

  return new Promise((resolve, reject) => {
    const request = index.openCursor(IDBKeyRange.upperBound(sevenDaysAgo));
    
    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;
      if (cursor) {
        const operation = cursor.value as OfflineOperation;
        if (operation.synced) {
          cursor.delete();
        }
        cursor.continue();
      } else {
        resolve();
      }
    };
    
    request.onerror = () => reject(request.error);
  });
}

// Obtener estadísticas de operaciones
export async function getOperationsStats() {
  const operations = await getPendingOperations();
  
  const stats = {
    total: operations.length,
    byType: {
      CREATE: operations.filter(op => op.type === 'CREATE').length,
      UPDATE: operations.filter(op => op.type === 'UPDATE').length,
      DELETE: operations.filter(op => op.type === 'DELETE').length,
    },
    byTable: {} as Record<string, number>,
    oldest: operations.length > 0 
      ? new Date(Math.min(...operations.map(op => op.timestamp)))
      : null,
  };

  operations.forEach(op => {
    stats.byTable[op.table] = (stats.byTable[op.table] || 0) + 1;
  });

  return stats;
}
