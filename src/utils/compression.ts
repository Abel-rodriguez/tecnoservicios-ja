// Utilidades de compresión para almacenamiento offline
import LZString from 'lz-string';

/**
 * Comprime datos a string usando LZ-String
 * Reduce significativamente el tamaño de datos JSON
 */
export function compressData(data: any): string {
  try {
    const jsonString = JSON.stringify(data);
    const compressed = LZString.compress(jsonString);
    return compressed;
  } catch (error) {
    console.error('Error compressing data:', error);
    throw new Error('Failed to compress data');
  }
}

/**
 * Descomprime string a datos originales
 */
export function decompressData<T = any>(compressed: string): T {
  try {
    const decompressed = LZString.decompress(compressed);
    if (!decompressed) {
      throw new Error('Decompression returned null');
    }
    return JSON.parse(decompressed);
  } catch (error) {
    console.error('Error decompressing data:', error);
    throw new Error('Failed to decompress data');
  }
}

/**
 * Comprime datos usando UTF16 (más eficiente para IndexedDB)
 */
export function compressToUTF16(data: any): string {
  try {
    const jsonString = JSON.stringify(data);
    return LZString.compressToUTF16(jsonString);
  } catch (error) {
    console.error('Error compressing to UTF16:', error);
    throw new Error('Failed to compress to UTF16');
  }
}

/**
 * Descomprime desde UTF16
 */
export function decompressFromUTF16<T = any>(compressed: string): T {
  try {
    const decompressed = LZString.decompressFromUTF16(compressed);
    if (!decompressed) {
      throw new Error('Decompression returned null');
    }
    return JSON.parse(decompressed);
  } catch (error) {
    console.error('Error decompressing from UTF16:', error);
    throw new Error('Failed to decompress from UTF16');
  }
}

/**
 * Calcula el ratio de compresión
 */
export function getCompressionRatio(original: any, compressed: string): number {
  const originalSize = JSON.stringify(original).length;
  const compressedSize = compressed.length;
  const ratio = ((originalSize - compressedSize) / originalSize) * 100;
  return Math.round(ratio * 100) / 100;
}

/**
 * Obtiene el tamaño en bytes de un objeto
 */
export function getDataSize(data: any): number {
  return new Blob([JSON.stringify(data)]).size;
}

/**
 * Formatea bytes a formato legible
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
