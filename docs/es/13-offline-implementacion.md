# Implementación del Modo Offline

## Resumen

El sistema TecnoServicios incluye soporte completo para modo offline que permite a los usuarios:
- ✅ Visualizar datos cacheados cuando no hay conexión
- ✅ Recibir notificaciones claras del estado de conexión
- ✅ Sincronización automática al recuperar conexión
- ❌ No se permiten operaciones de escritura (crear/editar/eliminar) en modo offline

## Arquitectura del Sistema Offline

### Componentes Principales

1. **OfflineReadOnlyContext** - Contexto principal que gestiona el estado offline
2. **useOfflineStatus** - Hook para detectar el estado de conexión
3. **useOfflineSync** - Hook para sincronización de datos pendientes
4. **useOfflineReadyQuery** - Hook que envuelve queries con soporte offline
5. **OfflineDataBanner** - Banner visual que indica modo offline
6. **OfflineIndicator** - Indicador flotante de estado de conexión

### Almacenamiento

El sistema utiliza **IndexedDB** con tres stores principales:
- `pendingRequests` - Peticiones pendientes de sincronizar
- `cachedData` - Datos cacheados con compresión LZ-String
- `offlineOperations` - Operaciones CRUD pendientes

## Cómo Usar el Sistema Offline

### 1. Usar useOfflineReadyQuery en Queries

```tsx
import { useOfflineReadyQuery } from '@/hooks/useOfflineReadyQuery';

function MyComponent() {
  const { data, isLoading, isUsingCache } = useOfflineReadyQuery({
    queryKey: ['clientes'],
    queryFn: async () => {
      const { data } = await supabase
        .from('cliente')
        .select('*')
        .order('cliente_id', { ascending: false });
      return data || [];
    },
    cacheKey: 'clientes_list',
    offlineEnabled: true, // Opcional, default true
  });

  return (
    <div>
      {isUsingCache && <p>📦 Mostrando datos del cache local</p>}
      {/* Resto del componente */}
    </div>
  );
}
```

### 2. Agregar Banner Offline a las Páginas

```tsx
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';

function MyPage() {
  return (
    <div>
      <OfflineDataBanner module="Clientes" />
      {/* Resto de la página */}
    </div>
  );
}
```

### 3. Prevenir Operaciones de Escritura en Offline

El hook `useOfflineCRUD` ya previene automáticamente las operaciones de escritura:

```tsx
import { useOfflineCRUD } from '@/hooks/useOfflineCRUD';

const { create, update, remove, isOnline } = useOfflineCRUD('cliente');

// Intentar crear cuando está offline mostrará un toast de advertencia
const handleCreate = async () => {
  try {
    await create(newData);
  } catch (error) {
    // El error ya fue manejado con un toast
  }
};
```

## Componentes UI del Sistema Offline

### OfflineDataBanner

Banner amarillo que aparece en la parte superior de cada módulo cuando está offline:

```tsx
<OfflineDataBanner module="Clientes" />
```

Características:
- ✅ Solo se muestra cuando está offline
- ✅ Animación suave de entrada
- ✅ Indica claramente que no se pueden hacer cambios
- ✅ Ícono pulsante para llamar la atención

### OfflineIndicator

Indicador flotante en la esquina inferior derecha que muestra:
- Estado de conexión (online/offline)
- Cantidad de operaciones pendientes
- Progreso de sincronización
- Botón de sincronización manual
- Conflictos pendientes

Características:
- ✅ Solo aparece cuando hay información relevante
- ✅ Tooltips informativos
- ✅ Botón de sincronización manual
- ✅ Indicadores visuales claros

## Notificaciones Toast

El sistema muestra diferentes toasts según el estado:

### Cuando se pierde conexión
```
⚠️ Modo Offline Activado
📦 Los datos se cargarán desde el cache local
```

### Cuando se recupera conexión
```
✅ Conexión Restaurada
Sincronizando datos con el servidor...
```

### Al intentar crear/editar/eliminar offline
```
⚠️ Modo Offline
📵 No se pueden crear registros sin conexión.
Los cambios se guardarán cuando vuelva la conexión.
```

## Caché y Compresión

### Configuración de TTL (Time To Live)

Por defecto, los datos se cachean por **60 minutos**:

```tsx
await cacheData(cacheKey, data, 60); // 60 minutos
```

Puedes ajustar el TTL según el tipo de dato:
- Datos estáticos: `60 * 24 * 7` (7 días)
- Datos dinámicos: `30` (30 minutos)
- Datos críticos: `5` (5 minutos)

### Compresión Automática

El sistema usa **LZ-String** para comprimir datos:
- ✅ Compresión UTF-16 eficiente
- ✅ Reducción típica del 50-70% en tamaño
- ✅ Descompresión automática al leer
- ✅ Estadísticas de compresión en consola

## Service Worker

El Service Worker (`/sw.js`) proporciona:
- ✅ Cache de assets estáticos (shell de la app)
- ✅ Cache de respuestas API con estrategia Network-First
- ✅ Página offline personalizada
- ✅ Sincronización en background

### Estrategias de Cache

1. **API Requests** - Network First, Cache Fallback
2. **Static Assets** - Cache First
3. **HTML Documents** - Network First
4. **Offline Fallback** - `/offline.html`

## Debugging

### Console Logs

El sistema imprime logs útiles:
- `📦 [Offline] Using cached data for: <key>`
- `💾 [Online] Cached data for: <key>`
- `📦 [Fallback] Using cached data for: <key>`
- `📦 Cache compression: <original> → <compressed> (<ratio>% saved)`

### DevTools

1. **Application → IndexedDB** - Ver stores y datos cacheados
2. **Application → Service Workers** - Estado del SW
3. **Application → Cache Storage** - Cache del SW
4. **Network** - Simular offline con DevTools

## Limitaciones Actuales

### ❌ No soportado en modo offline:
- Crear nuevos registros
- Editar registros existentes
- Eliminar registros
- Subir archivos
- Operaciones que requieren validación del servidor

### ✅ Soportado en modo offline:
- Ver listados de datos
- Ver detalles de registros
- Buscar y filtrar (datos cacheados)
- Navegar entre páginas
- Ver estadísticas (datos cacheados)

## Mejores Prácticas

### 1. Siempre usa useOfflineReadyQuery para queries que necesiten soporte offline

```tsx
// ❌ NO - Sin soporte offline
const { data } = useQuery({
  queryKey: ['data'],
  queryFn: fetchData,
});

// ✅ SÍ - Con soporte offline
const { data, isUsingCache } = useOfflineReadyQuery({
  queryKey: ['data'],
  queryFn: fetchData,
  cacheKey: 'my_data',
});
```

### 2. Agrega el banner offline en todas las páginas principales

```tsx
function Page() {
  return (
    <div>
      <OfflineDataBanner module="Nombre del Módulo" />
      {/* Contenido */}
    </div>
  );
}
```

### 3. Usa TTL apropiado según el tipo de dato

```tsx
// Datos que cambian frecuentemente - TTL corto
cacheData('stats', data, 5); // 5 minutos

// Datos relativamente estables - TTL medio
cacheData('clientes', data, 60); // 1 hora

// Datos estáticos - TTL largo
cacheData('configuracion', data, 60 * 24); // 24 horas
```

### 4. Maneja el estado isUsingCache en la UI

```tsx
const { data, isUsingCache } = useOfflineReadyQuery({...});

return (
  <div>
    {isUsingCache && (
      <Badge variant="outline">
        📦 Cache Local
      </Badge>
    )}
    {/* Contenido */}
  </div>
);
```

## Resolución de Problemas

### Los datos no se cachean

1. Verifica que `offlineEnabled` sea `true`
2. Verifica que la query se ejecute correctamente online
3. Revisa la consola por errores de IndexedDB
4. Limpia el cache: `Application → IndexedDB → Delete Database`

### El banner offline no aparece

1. Verifica que esté importado: `<OfflineDataBanner />`
2. Verifica que `OfflineReadOnlyProvider` envuelva la app
3. Prueba desconectar completamente la red (no solo DevTools)

### El Service Worker no se registra

1. Verifica que `sw.js` exista en `/public/sw.js`
2. Verifica HTTPS o localhost (SW requiere contexto seguro)
3. Revisa la consola por errores de registro
4. Limpia el cache del navegador

### Las operaciones de escritura no se bloquean

1. Verifica que uses `useOfflineCRUD` para operaciones
2. Verifica que el contexto `OfflineReadOnlyProvider` esté activo
3. Revisa los logs en consola para debugging

## Migración de Queries Existentes

Para agregar soporte offline a queries existentes:

```tsx
// ANTES
const { data } = useQuery({
  queryKey: ['clientes'],
  queryFn: async () => {
    const { data } = await supabase.from('cliente').select('*');
    return data;
  },
});

// DESPUÉS
const { data, isUsingCache } = useOfflineReadyQuery({
  queryKey: ['clientes'],
  queryFn: async () => {
    const { data } = await supabase.from('cliente').select('*');
    return data;
  },
  cacheKey: 'clientes_list', // ← Nueva propiedad
});
```

## Próximas Mejoras

### En desarrollo:
- [ ] Soporte para operaciones de escritura offline con sincronización posterior
- [ ] Resolución automática de conflictos con estrategias configurables
- [ ] Indicadores de tamaño de cache y limpieza automática
- [ ] Sincronización selectiva por módulo
- [ ] PWA completo con instalación

### Propuestas:
- [ ] Soporte para adjuntos offline
- [ ] Pre-caching inteligente basado en uso
- [ ] Compresión avanzada con diferentes algoritmos
- [ ] Dashboard de gestión de cache offline
