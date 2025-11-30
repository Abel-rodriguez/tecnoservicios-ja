# Módulo de Auditoría del Sistema

## Descripción General

El módulo de Auditoría permite a los administradores visualizar y analizar todos los cambios realizados en el sistema, proporcionando trazabilidad completa de las operaciones.

## Características Principales

### Visualización de Logs

- **Historial completo**: Registro de todas las operaciones (INSERT, UPDATE, DELETE)
- **Información detallada**: Cada registro incluye:
  - Fecha y hora exacta
  - Usuario que realizó la acción
  - Tabla afectada
  - ID del registro modificado
  - Dirección IP del usuario
  - User Agent del navegador
  - Valores anteriores y nuevos (cuando aplique)

### Filtros Avanzados

#### Filtro por Tabla
Selecciona la tabla específica que deseas auditar:
- Clientes
- Electrodomésticos
- Tickets
- Reparaciones
- Entregas
- Inventario
- Usuarios
- Configuración

#### Filtro por Acción
- **INSERCIÓN**: Nuevos registros creados
- **ACTUALIZACIÓN**: Registros modificados
- **ELIMINACIÓN**: Registros eliminados

#### Filtro por Usuario
Filtra las acciones realizadas por un usuario específico para auditorías individuales.

#### Filtro por Fecha
Define un rango de fechas para acotar la búsqueda:
- Fecha desde
- Fecha hasta

### Estadísticas de Auditoría

El panel superior muestra:
- **Total de Registros**: Cantidad total de eventos auditados
- **Registros Hoy**: Eventos ocurridos en el día actual
- **Inserciones**: Total de registros creados
- **Actualizaciones**: Total de modificaciones
- **Eliminaciones**: Total de registros eliminados

### Detalles del Registro

Al hacer clic en "Ver Detalles" de cualquier registro, se muestra:

#### Información General
- Tabla afectada
- Acción realizada
- ID del registro
- Fecha y hora
- Usuario responsable
- Dirección IP
- User Agent

#### Comparación de Valores
- **Valores Anteriores**: Estado previo del registro (en actualizaciones y eliminaciones)
- **Valores Nuevos**: Estado posterior del registro (en inserciones y actualizaciones)

## Exportación de Datos

### Formatos Disponibles
- **PDF**: Documento portátil ideal para impresión y archivo
- **Excel**: Hoja de cálculo para análisis avanzado

### Opciones de Exportación

#### Alcance
- **Página actual**: Solo los registros visibles en la página actual
- **Todos los datos filtrados**: Todos los registros que cumplen con los filtros aplicados

#### Rango de Registros
Define un rango específico de registros a exportar:
- Desde el registro N
- Hasta el registro M
- Dejar vacío para exportar todo el alcance seleccionado

#### Columnas Personalizables
Selecciona qué columnas incluir en la exportación:
- Fecha/Hora
- Usuario
- Tabla
- Acción
- ID Registro
- IP
- User Agent
- Valores Anteriores
- Valores Nuevos

### Proceso de Exportación

1. Haz clic en el botón "Exportar"
2. Selecciona el formato (PDF o Excel)
3. Define el alcance (página actual o todos los filtrados)
4. Configura el rango de registros (opcional)
5. Selecciona las columnas a incluir
6. Haz clic en "Exportar"
7. El archivo se descargará automáticamente

## Casos de Uso Comunes

### Auditoría de Seguridad
1. Filtra por usuario sospechoso
2. Revisa todas las eliminaciones realizadas
3. Verifica las IPs de acceso
4. Exporta el informe en PDF

### Recuperación de Datos
1. Busca el registro eliminado por fecha
2. Consulta los valores anteriores
3. Verifica quién realizó la eliminación
4. Recrea el registro si es necesario

### Análisis de Actividad
1. Filtra por rango de fechas
2. Agrupa por tipo de acción
3. Identifica patrones de uso
4. Exporta a Excel para análisis detallado

### Cumplimiento Normativo
1. Configura exportaciones periódicas
2. Archiva los registros de auditoría
3. Mantén evidencia de todos los cambios
4. Cumple con regulaciones de trazabilidad

## Mejores Prácticas

### Revisión Regular
- Revisa los logs semanalmente
- Identifica actividad inusual
- Verifica que solo usuarios autorizados realicen cambios críticos

### Retención de Datos
- Los logs se mantienen indefinidamente
- Considera exportaciones periódicas para archivo externo
- Libera espacio eliminando logs muy antiguos (si es permitido por tu normativa)

### Seguridad
- Solo administradores tienen acceso al módulo de auditoría
- No es posible modificar o eliminar registros de auditoría
- Todos los accesos al módulo también quedan registrados

### Análisis de Tendencias
- Identifica horarios pico de actividad
- Detecta usuarios más activos
- Analiza tipos de operaciones más frecuentes
- Optimiza flujos de trabajo basándote en los datos

## Limitaciones

- Los registros de auditoría no pueden ser modificados ni eliminados por usuarios
- El sistema registra automáticamente todas las operaciones en las tablas principales
- Algunos cambios internos del sistema pueden no quedar registrados
- La auditoría no incluye consultas SELECT (solo cambios de datos)

## Notas Importantes

> ⚠️ **Privacidad**: Los logs de auditoría contienen información sensible. Asegúrate de cumplir con las leyes de protección de datos al exportar o compartir esta información.

> 💡 **Tip**: Usa los filtros combinados para búsquedas más precisas. Por ejemplo: usuario + tabla + rango de fechas.

> 🔒 **Seguridad**: La auditoría es una herramienta fundamental para detectar accesos no autorizados o cambios maliciosos en el sistema.
