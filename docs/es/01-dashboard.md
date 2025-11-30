# Dashboard - Panel Principal

## Descripción General

El Dashboard es la página principal del sistema que proporciona una vista rápida del estado actual del taller de reparaciones.

## Componentes del Dashboard

### 1. Tarjetas de Estado

En la parte superior del dashboard encontrará cuatro tarjetas con estadísticas clave:

#### Reparaciones Pendientes

- Número total de reparaciones en proceso
- Indicador visual con ícono de reloj
- Muestra las reparaciones que aún no han sido completadas

#### Reparaciones Completadas

- Número de reparaciones finalizadas
- Indicador visual con ícono de check
- Reparaciones que ya tienen fecha de finalización

#### Clientes Activos

- Total de clientes registrados en el sistema
- Indicador visual con ícono de usuarios
- Incluye todos los clientes con servicios

#### Reparaciones Retrasadas

- Equipos que necesitan atención inmediata
- Indicador visual con ícono de alerta
- Marca reparaciones que requieren seguimiento urgente

### 2. Calendario Interactivo

Sistema de calendario mensual con gestión de eventos y días festivos:

#### Características del Calendario

- **Vista mensual**: Navegación entre meses usando flechas
- **Selección de días**: Click en cualquier día para ver sus eventos
- **Indicadores visuales**:
  - Punto azul: Días con eventos personales
  - Punto rojo: Días festivos
  - Día resaltado: Día seleccionado actualmente

#### Gestión de Eventos

- **Agregar eventos**: Click en el botón "+" junto a un día seleccionado
- **Campos del evento**:
  - Título (obligatorio)
  - Hora (opcional)
  - Descripción (opcional)
- **Eliminar eventos**: Click en el botón X junto al evento

#### Días Festivos Automáticos

- Detección automática del país basado en la zona horaria
- Carga de festivos nacionales desde API externa (Nager.Date)
- Sincronización con base de datos local
- Identificación de días festivos y días bancarios
- Muestra el código de país detectado (ej: VE, US, ES)

### 3. Acciones Rápidas

Botones de acceso directo a funciones comunes:

- **Nueva Reparación**: Abre el formulario para registrar una nueva reparación
- **Nuevo Cliente**: Redirige al módulo de clientes para registro

### 4. Reparaciones Recientes

Lista de las últimas reparaciones registradas:

- Información básica de cada reparación (cliente, equipo, estado)
- Indicador visual de estado
- Botón para ver detalles completos en el módulo de reparaciones
- Enlace directo para ver todas las reparaciones

### 5. Entregas Recientes

Lista de las últimas entregas programadas:

- Fecha de entrega
- Cliente y equipo
- Estado de la entrega
- Botón de acceso al módulo completo de entregas

## Controles de Actualización

### Botón de Refrescar

- Ubicado en la sección superior
- Actualiza todos los datos del dashboard
- Limpia la caché de consultas si es necesario

### Manejo de Errores

- Mensajes claros de error cuando hay problemas cargando datos
- Opción de reintentar la carga automáticamente
- Botón para limpiar caché en caso de problemas persistentes

## Internacionalización

El sistema soporta múltiples idiomas:

- **Español** (es)
- **Inglés** (en)
- **Francés** (fr)
- **Portugués** (pt)

Todos los textos del calendario, eventos y festivos se traducen automáticamente según el idioma seleccionado.

## Navegación

### Desde Dashboard

- Click en tarjetas de estado para filtrar por categoría
- Botones de acciones rápidas para crear nuevos registros
- Lista de reparaciones recientes con acceso directo a detalles
- Acceso rápido al módulo completo desde cada sección

## Versión Móvil

En dispositivos móviles:

- Tarjetas apiladas verticalmente para mejor visualización
- Calendario adaptado a pantalla táctil
- Acciones rápidas optimizadas para móvil
- Listas con scroll optimizado
- Navegación simplificada
