# Ejemplos de Implementación Offline

## Hook `useSupabaseOffline`

Este hook simplifica la integración del modo offline en cualquier componente que use Supabase.

### Uso Básico en un Formulario

```tsx
import { useSupabaseOffline } from '@/hooks/useSupabaseOffline';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';

const ClientForm = ({ onClose }: { onClose: () => void }) => {
  const { create, isCreating, isOnline } = useSupabaseOffline({
    table: 'cliente',
    queryKey: ['clientes'],
    onSuccess: () => {
      onClose();
    },
  });

  const onSubmit = (data: any) => {
    create(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <OfflineDataBanner module="Clientes" />
      
      {/* Campos del formulario */}
      
      <Button 
        type="submit" 
        disabled={isCreating}
      >
        {isCreating ? 'Guardando...' : 'Guardar Cliente'}
      </Button>
    </form>
  );
};
```

### Actualización de Registros

```tsx
const EditClientForm = ({ clientId, onClose }: EditProps) => {
  const { update, isUpdating } = useSupabaseOffline({
    table: 'cliente',
    queryKey: ['clientes', clientId],
    onSuccess: () => {
      onClose();
    },
  });

  const onSubmit = (data: any) => {
    update({ id: clientId, data });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Formulario */}
    </form>
  );
};
```

### Eliminación de Registros

```tsx
const DeleteClientButton = ({ clientId }: { clientId: number }) => {
  const { remove, isDeleting } = useSupabaseOffline({
    table: 'cliente',
    queryKey: ['clientes'],
  });

  const handleDelete = () => {
    if (confirm('¿Eliminar este cliente?')) {
      remove(clientId);
    }
  };

  return (
    <Button 
      onClick={handleDelete}
      disabled={isDeleting}
      variant="destructive"
    >
      {isDeleting ? 'Eliminando...' : 'Eliminar'}
    </Button>
  );
};
```

## Sincronización Automática

El sistema sincroniza automáticamente cuando:

1. **La conexión se restaura**: `useOfflineSync` detecta cuando vuelve el internet
2. **Cada 5 segundos**: Verifica si hay operaciones pendientes (si está online)
3. **Al cargar la aplicación**: Si hay operaciones pendientes al iniciar

### Flujo de Sincronización

```
┌─────────────────┐
│  Usuario crea   │
│  dato offline   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Guarda en       │
│ IndexedDB       │
│ (offlineOps)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Muestra toast   │
│ "Guardado       │
│  localmente"    │
└────────┬────────┘
         │
    (esperando...)
         │
         ▼
┌─────────────────┐
│ Conexión        │
│ restaurada      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ useOfflineSync  │
│ detecta online  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Lee operaciones │
│ pendientes      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Envía a         │
│ Supabase        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Elimina de      │
│ IndexedDB       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Invalida        │
│ queries         │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Toast: "X       │
│ cambios         │
│ sincronizados"  │
└─────────────────┘
```

## Compresión de Datos

Los datos se comprimen automáticamente al guardarse:

```typescript
// Antes: 125KB
const clientData = { /* ... grandes datos ... */ };

// Se comprime automáticamente en setCachedData
await setCachedData('clientes_list', clientData);

// Después: ~40KB (68% de ahorro)
// Se descomprime automáticamente en getCachedData
const cached = await getCachedData('clientes_list');
```

### Estadísticas de Compresión

```typescript
import { getStorageStats } from '@/utils/offlineStorage';

const stats = await getStorageStats();
console.log(stats);
// {
//   pendingCount: 3,
//   totalOriginalSize: 524288,  // 512KB
//   totalCompressedSize: 167772, // 164KB
//   compressionRatio: 68,        // 68% ahorrado
//   spaceSaved: '348 KB'
// }
```

## Indicadores Visuales

### Banner de Modo Offline

```tsx
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';

<OfflineDataBanner module="Tickets" />
```

Muestra:
- 📵 Icono de offline
- Mensaje informativo
- Badge con "Cache Local"
- Descripción de limitaciones

### Indicador de Estado

```tsx
import { OfflineIndicator } from '@/components/common/OfflineIndicator';

// En layout principal
<OfflineIndicator />
```

Muestra en la esquina:
- Estado de conexión (online/offline)
- Operaciones pendientes
- Progreso de sincronización
- Botón de sincronización manual

## Manejo de Errores

### Errores de Sincronización

Si una operación falla al sincronizarse:

1. Se mantiene en la cola de pendientes
2. Se muestra un toast de advertencia
3. Se reintenta en la siguiente sincronización
4. Después de 7 días, se marca como antigua (requiere revisión manual)

### Datos Corruptos

Si los datos en cache están corruptos:

1. Se detecta al intentar descomprimir
2. Se elimina el dato corrupto automáticamente
3. Se registra el error en consola
4. Retorna `null` (como si no existiera)

## Consultar Estado Offline

```tsx
import { useOfflineStatus } from '@/hooks/useOfflineStatus';

const MyComponent = () => {
  const { isOnline, isOffline, wasOffline } = useOfflineStatus();

  if (isOffline) {
    return <div>Modo Offline: Solo lectura</div>;
  }

  if (wasOffline) {
    return <div>Sincronizando datos recientes...</div>;
  }

  return <div>Modo Online: Todas las operaciones disponibles</div>;
};
```

## Testing Offline

### Simular Offline en DevTools

1. Abrir Chrome DevTools (F12)
2. Ir a la pestaña "Network"
3. Cambiar "No throttling" a "Offline"
4. Intentar crear/editar/eliminar datos
5. Verificar que se guardan localmente
6. Cambiar de vuelta a "Online"
7. Verificar que se sincronizan automáticamente

### Verificar IndexedDB

1. Abrir Chrome DevTools
2. Ir a "Application" > "Storage" > "IndexedDB"
3. Expandir "TecnoServiciosOfflineDB"
4. Ver stores:
   - `offlineOperations`: Operaciones pendientes
   - `cachedData`: Datos en cache
   - `pendingRequests`: Peticiones HTTP pendientes

## Mejores Prácticas

1. **Siempre usar `OfflineDataBanner`** en formularios que pueden funcionar offline
2. **Validar datos antes de guardar** offline (evitar datos incorrectos)
3. **Informar al usuario** del estado actual (online/offline/sincronizando)
4. **No asumir que los datos están sincronizados** inmediatamente
5. **Manejar conflictos** si el mismo dato se modifica offline y online

## Limitaciones Actuales

- Los datos solo persisten en el navegador actual
- No hay sincronización entre dispositivos
- Las operaciones muy antiguas (>7 días) se limpian automáticamente
- No se sincronizan archivos/imágenes (solo datos de texto)
- Los IDs temporales pueden causar problemas con relaciones
