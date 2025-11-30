# Modo Offline

## Descripción General

El Modo Offline permite continuar usando el sistema cuando la conexión a internet es inestable o inexistente. Los datos se almacenan localmente y se sincronizan automáticamente cuando se recupera la conexión.

## Características Principales

### Almacenamiento Local

- Los datos se guardan en el navegador del dispositivo
- Funciona sin conexión a internet
- Sincronización automática al restaurar conexión
- Caché inteligente de datos frecuentemente accedidos

### Indicadores de Estado

- **Icono verde**: Conectado - Sincronización activa
- **Icono naranja**: Offline - Trabajando localmente
- **Icono rojo con número**: Cambios pendientes de sincronización

### Banner Informativo

Cuando estás trabajando offline, verás un banner amarillo en la parte superior indicando:

- Estado de conexión
- Cantidad de cambios pendientes
- Botón para forzar sincronización manual

## Funcionalidades Disponibles Offline

### Operaciones de Lectura (Siempre Disponibles)

- Consultar clientes
- Ver tickets
- Revisar reparaciones
- Consultar entregas
- Ver inventario
- Revisar electrodomésticos

### Operaciones de Escritura (Según Configuración)

#### Modo Solo Lectura (Por Defecto)

- No se permiten modificaciones
- Solo consulta de información
- Ideal para revisión en terreno
- Sin riesgo de conflictos

#### Modo Lectura/Escritura

> ⚠️ **Solo administradores pueden habilitar esta opción**

Permite:

- Crear nuevos registros
- Modificar registros existentes
- Eliminar registros
- Todas las operaciones se guardan localmente

## Configuración del Modo Offline

### Acceso a Configuración

1. Ve a **Configuración** (menú lateral)
2. Haz clic en la pestaña **Offline**
3. Verás las opciones de configuración

## Sincronización de Datos

### Sincronización Automática

El sistema sincroniza automáticamente cuando:

- Se detecta conexión a internet
- Han pasado 5 minutos desde el último intento
- El usuario navega entre páginas
- Se abre la aplicación

### Sincronización Manual

1. Haz clic en el botón de sincronizar (en el banner offline)
2. O ve a **Configuración > Offline**
3. Haz clic en "Sincronizar ahora"
4. Espera confirmación de sincronización completa

### Prioridad de Sincronización

1. **Creaciones**: Nuevos registros primero
2. **Actualizaciones**: Modificaciones después
3. **Eliminaciones**: Borrados al final

## Resolución de Conflictos

### ¿Qué es un Conflicto?

Ocurre cuando:

- Modificas un registro offline
- Otro usuario modifica el mismo registro online
- Ambos cambios llegan al servidor

### Detección de Conflictos

El sistema te alertará cuando detecte:

- Cambios concurrentes en el mismo registro
- Eliminaciones de registros modificados
- Modificaciones de registros eliminados

### Resolver Conflictos Manualmente

Cuando aparezca el diálogo de conflicto:

1. **Revisa ambas versiones**:

   - **Versión Local**: Tus cambios offline
   - **Versión Servidor**: Cambios del otro usuario

2. **Selecciona una opción**:

   - **Mantener Local**: Sobrescribe los cambios del servidor con los tuyos
   - **Mantener Servidor**: Descarta tus cambios, mantén los del servidor
   - **Revisar Manualmente**: Combina ambos cambios (cuando sea posible)

3. **Confirma la resolución**
4. El registro se sincroniza con la versión elegida

> 💡 **Tip**: Si no estás seguro, contacta al otro usuario antes de resolver el conflicto.

## Gestión del Caché

### Ver Estado del Caché

En **Configuración > Offline**:

- **Espacio usado**: Cantidad de almacenamiento utilizado
- **Registros almacenados**: Cuántos datos hay en caché
- **Última sincronización**: Cuándo fue la última actualización

### Limpiar Caché

#### Limpieza Selectiva

1. Ve a **Configuración > Offline**
2. Selecciona el módulo a limpiar
3. Haz clic en "Limpiar caché del módulo"
4. Confirma la acción

#### Limpieza Total

1. Ve a **Configuración > Offline**
2. Haz clic en "Limpiar todo el caché"
3. **ADVERTENCIA**: Se perderán cambios no sincronizados
4. Confirma escribiendo "LIMPIAR"

> ⚠️ **CRÍTICO**: Antes de limpiar, asegúrate de que todos los cambios estén sincronizados.

### Actualizar Caché

Fuerza la descarga de datos frescos desde el servidor:

1. Haz clic en "Actualizar caché"
2. El sistema descarga los últimos datos
3. Se sobrescribe el caché local (sin perder cambios pendientes)

## Casos de Uso Comunes

### Técnico en Terreno

**Escenario**: Realizar reparaciones sin internet

1. **Antes de salir**:

   - Habilita modo offline
   - Activa "Permitir modificaciones offline"
   - Sincroniza datos frescos
   - Verifica que tienes los tickets del día

2. **En terreno**:

   - Consulta información del cliente
   - Registra reparaciones
   - Actualiza estados
   - Toma notas

3. **Al regresar**:
   - Conéctate a WiFi
   - Sincroniza automáticamente
   - Verifica que todo se haya sincronizado
   - Resuelve conflictos si aparecen

### Recepcionista con Internet Inestable

**Escenario**: Atención al cliente con conexión intermitente

1. Habilita modo offline en "Solo lectura"
2. Consulta información de clientes y tickets
3. Cuando se necesite crear/editar, espera conexión
4. O activa modificaciones offline temporalmente

### Zona Rural sin Cobertura

**Escenario**: Sucursal en zona sin internet confiable

1. **Configuración inicial**:

   - Habilita modo offline completo
   - Activa modificaciones offline
   - Configura límites altos (300-500 registros)
   - Activa todos los módulos necesarios

2. **Uso diario**:

   - Trabaja normalmente
   - El sistema guarda todo localmente
   - Al final del día, conecta a internet
   - Sincroniza todos los cambios

3. **Mantenimiento**:
   - Sincroniza al menos una vez al día
   - Limpia caché semanalmente
   - Verifica espacio de almacenamiento

## Mejores Prácticas

### Preparación

1. **Antes de ir offline**:

   - Sincroniza todos los cambios
   - Actualiza el caché con datos frescos
   - Verifica que tienes todos los datos necesarios
   - Prueba el acceso offline brevemente

2. **Planificación**:
   - Identifica qué módulos necesitarás
   - Activa solo lo necesario
   - Configura límites apropiados
   - Documenta tu configuración

### Durante Uso Offline

1. **Crea registros completos**:

   - Llena todos los campos posibles
   - Evita referencias a datos no descargados
   - Toma notas detalladas

2. **Gestiona cambios**:

   - Limita modificaciones a registros críticos
   - Evita editar los mismos registros que otros usuarios
   - Documenta cambios importantes

3. **Monitorea el estado**:
   - Revisa cuántos cambios tienes pendientes
   - Verifica el espacio disponible
   - Intenta sincronizar cuando sea posible

### Al Sincronizar

1. **Preparación**:

   - Conecta a WiFi estable
   - Cierra otras aplicaciones pesadas
   - Ten paciencia durante la sincronización

2. **Verificación**:

   - Confirma que el contador llegue a cero
   - Revisa que todos los registros se sincronizaron
   - Busca mensajes de error

3. **Resolución de problemas**:
   - Si hay conflictos, resuélvelos inmediatamente
   - Si fallan sincronizaciones, intenta de nuevo
   - Contacta soporte si persisten errores

## Limitaciones Conocidas

### Funcionalidades No Disponibles Offline

- Auditoría del sistema
- Estadísticas en tiempo real
- Exportación de datos
- Gestión de usuarios
- Configuración del sistema
- Búsquedas complejas con joins

### Límites Técnicos

- **Almacenamiento**: Máximo 500 registros por módulo
- **Tamaño**: Depende del navegador (generalmente 5-50 MB)

### Consideraciones de Rendimiento

- Más registros = más tiempo de carga inicial
- Sincronización puede tardar varios minutos
- El navegador puede ralentizarse con muchos datos

## Solución de Problemas

### La Sincronización No Funciona

1. Verifica tu conexión a internet
2. Cierra y vuelve a abrir la aplicación
3. Intenta sincronización manual
4. Revisa la consola del navegador por errores
5. Contacta soporte si persiste

### Conflictos Repetidos

1. Coordina con tu equipo horarios de trabajo
2. Define quién edita qué registros
3. Sincroniza más frecuentemente
4. Considera trabajar en modo solo lectura

### Espacio Insuficiente

1. Limpia caché de módulos no usados
2. Reduce límites de registros
3. Desactiva módulos innecesarios
4. Borra datos del navegador (cuidado con cambios pendientes)

### Pérdida de Datos

1. **Antes de limpiar caché**: Sincroniza todo
2. **No cierres el navegador** durante sincronización
3. **Haz respaldos** de datos críticos
4. **Exporta informes** importantes regularmente

## Notas Importantes

> 💡 **Rendimiento**: El modo offline funciona mejor en dispositivos modernos con buena capacidad de almacenamiento.

> ⚠️ **Seguridad**: Los datos offline se almacenan en el navegador. Usa contraseña de dispositivo y no compartas tu sesión.

> 🔒 **Privacidad**: Los datos offline se mantienen en el dispositivo hasta que los elimines o limpies el caché.

> 🚀 **Productividad**: El modo offline aumenta la velocidad de carga al tener datos localmente, incluso con buena conexión.

> 📱 **Móvil**: El modo offline es especialmente útil en tablets y smartphones para trabajo en terreno.
