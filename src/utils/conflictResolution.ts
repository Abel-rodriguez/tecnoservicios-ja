// Sistema de resolución de conflictos para datos offline

export type ConflictResolutionStrategy = 
  | 'server-wins'      // El servidor gana siempre
  | 'client-wins'      // El cliente gana siempre
  | 'last-write-wins'  // El último cambio gana (por timestamp)
  | 'manual'           // Requiere intervención manual
  | 'merge';           // Intentar fusionar automáticamente

export interface DataVersion {
  version: number;
  timestamp: number;
  data: any;
  hash: string;
}

export interface ConflictData {
  id: string;
  table: string;
  localVersion: DataVersion;
  serverVersion: DataVersion;
  conflictType: 'update' | 'delete' | 'concurrent';
  detectedAt: number;
  resolved: boolean;
  resolution?: {
    strategy: ConflictResolutionStrategy;
    mergedData?: any;
    resolvedAt: number;
    resolvedBy: 'auto' | 'manual';
  };
}

// Generar hash simple de datos para detectar cambios
export function generateDataHash(data: any): string {
  const str = JSON.stringify(data, Object.keys(data).sort());
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

// Detectar si hay conflicto entre dos versiones
export function detectConflict(
  localData: DataVersion,
  serverData: DataVersion
): boolean {
  // Si los hashes son diferentes y las versiones no coinciden, hay conflicto
  return localData.hash !== serverData.hash && localData.version !== serverData.version;
}

// Estrategia: Server Wins
export function resolveServerWins(conflict: ConflictData): any {
  console.log('Resolving conflict: Server Wins', conflict.id);
  return conflict.serverVersion.data;
}

// Estrategia: Client Wins
export function resolveClientWins(conflict: ConflictData): any {
  console.log('Resolving conflict: Client Wins', conflict.id);
  return conflict.localVersion.data;
}

// Estrategia: Last Write Wins
export function resolveLastWriteWins(conflict: ConflictData): any {
  console.log('Resolving conflict: Last Write Wins', conflict.id);
  
  if (conflict.localVersion.timestamp > conflict.serverVersion.timestamp) {
    return conflict.localVersion.data;
  } else {
    return conflict.serverVersion.data;
  }
}

// Estrategia: Merge automático (campos no conflictivos)
export function resolveMerge(conflict: ConflictData): any {
  console.log('Resolving conflict: Auto Merge', conflict.id);
  
  const local = conflict.localVersion.data;
  const server = conflict.serverVersion.data;
  const merged: any = { ...server }; // Comenzar con datos del servidor

  // Intentar fusionar campos que no colisionan
  for (const key in local) {
    if (local.hasOwnProperty(key)) {
      // Si el servidor no tiene este campo, usar el del cliente
      if (!(key in server)) {
        merged[key] = local[key];
      }
      // Si ambos tienen el campo pero son diferentes
      else if (local[key] !== server[key]) {
        // Para campos timestamp, usar el más reciente
        if (key.includes('updated_at') || key.includes('modified_at')) {
          merged[key] = new Date(local[key]) > new Date(server[key]) 
            ? local[key] 
            : server[key];
        }
        // Para campos numéricos, usar el mayor (asumiendo que es un incremento)
        else if (typeof local[key] === 'number' && typeof server[key] === 'number') {
          merged[key] = Math.max(local[key], server[key]);
        }
        // Para otros casos, preferir el cliente si tiene valor y servidor no
        else if (local[key] && !server[key]) {
          merged[key] = local[key];
        }
        // En caso contrario, mantener el del servidor (ya está en merged)
      }
    }
  }

  return merged;
}

// Resolver conflicto con estrategia específica
export function resolveConflict(
  conflict: ConflictData,
  strategy: ConflictResolutionStrategy,
  manualData?: any
): any {
  switch (strategy) {
    case 'server-wins':
      return resolveServerWins(conflict);
    
    case 'client-wins':
      return resolveClientWins(conflict);
    
    case 'last-write-wins':
      return resolveLastWriteWins(conflict);
    
    case 'merge':
      return resolveMerge(conflict);
    
    case 'manual':
      if (!manualData) {
        throw new Error('Manual resolution requires data');
      }
      console.log('Resolving conflict: Manual', conflict.id);
      return manualData;
    
    default:
      // Por defecto, usar last-write-wins
      return resolveLastWriteWins(conflict);
  }
}

// Comparar diferencias entre dos objetos
export function getDataDiff(obj1: any, obj2: any): Record<string, { old: any; new: any }> {
  const diff: Record<string, { old: any; new: any }> = {};
  
  const allKeys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);
  
  for (const key of allKeys) {
    if (obj1[key] !== obj2[key]) {
      diff[key] = {
        old: obj1[key],
        new: obj2[key],
      };
    }
  }
  
  return diff;
}

// Validar que los datos resueltos son válidos
export function validateResolvedData(data: any, table: string): boolean {
  // Validaciones básicas
  if (!data || typeof data !== 'object') {
    return false;
  }

  // Validar campos requeridos según la tabla
  const requiredFields: Record<string, string[]> = {
    'cliente': ['cli_nombre', 'cli_cedula', 'cli_telefono'],
    'electrodomesticos': ['elec_nombre_obj'],
    'ticket': ['cliente_id'],
    'reparacion': ['rep_falla_ec'],
    'entregas': ['ticket_id', 'elec_id', 'monto_pagado'],
  };

  const required = requiredFields[table] || [];
  
  for (const field of required) {
    if (!(field in data) || data[field] === null || data[field] === undefined) {
      console.error(`Missing required field: ${field} for table: ${table}`);
      return false;
    }
  }

  return true;
}

// Crear un snapshot de datos con versionado
export function createDataSnapshot(data: any, version: number = 1): DataVersion {
  return {
    version,
    timestamp: Date.now(),
    data: { ...data },
    hash: generateDataHash(data),
  };
}

// Determinar la mejor estrategia automática para un conflicto
export function suggestStrategy(conflict: ConflictData): ConflictResolutionStrategy {
  const diff = getDataDiff(conflict.localVersion.data, conflict.serverVersion.data);
  const diffCount = Object.keys(diff).length;
  
  // Si solo hay diferencias en timestamps, usar last-write-wins
  const onlyTimestampDiffs = Object.keys(diff).every(key => 
    key.includes('updated_at') || key.includes('modified_at') || key.includes('timestamp')
  );
  
  if (onlyTimestampDiffs) {
    return 'last-write-wins';
  }
  
  // Si hay muchas diferencias (>50% de campos), probablemente necesita revisión manual
  const totalFields = new Set([
    ...Object.keys(conflict.localVersion.data),
    ...Object.keys(conflict.serverVersion.data)
  ]).size;
  
  if (diffCount > totalFields * 0.5) {
    return 'manual';
  }
  
  // Si el cliente es más reciente, intentar merge
  if (conflict.localVersion.timestamp > conflict.serverVersion.timestamp) {
    return 'merge';
  }
  
  // Por defecto, server wins (más seguro)
  return 'server-wins';
}
