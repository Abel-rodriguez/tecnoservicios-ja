# Módulo de Tickets (Órdenes de Servicio)

## Descripción General

El módulo de tickets es el núcleo del sistema de gestión. Un ticket representa una orden de servicio completa, desde que el cliente ingresa un equipo hasta que se entrega reparado.

## Vista Principal

### Barra de Herramientas

#### Botón Nuevo Ticket

- **Ubicación**: Esquina superior derecha
- **Función**: Abre el formulario para crear una nueva orden de servicio
- **Permisos**: Administradores y Recepción

#### Búsqueda Rápida

- **Por número de ticket**: Búsqueda exacta
- **Por cliente**: Nombre o teléfono
- **Por equipo**: Tipo, marca o modelo
- **Por estado**: Filtrar por estado actual

### Lista de Tickets

#### Tarjeta de Ticket (Vista Mejorada)

Cada tarjeta muestra:

**Encabezado**:

- **Número de ticket**: Identificador único con formato #XXXX
- **Estado**: Badge con color según estado
- **Fecha de creación**: DD/MM/YYYY

**Información del Cliente**:

- Nombre completo
- Teléfono de contacto

**Información del Equipo**:

- Tipo de electrodoméstico con ícono
- Marca y modelo
- Ubicación

**Detalles del Servicio**:

- Problema reportado

**Estado de Pago**:

- Monto total
- Abonos realizados
- Saldo pendiente
- Badge de estado de pago

**Acciones Rápidas**:

- Ver detalles completos
- Eliminar (solo Admin)

## Crear Nuevo Ticket

### Asistente de Creación (Paso a Paso)

#### Paso 1: Seleccionar Cliente

**Opción A: Cliente Existente**

1. Campo de búsqueda con autocompletado
2. Escribe nombre o teléfono
3. Selecciona de la lista de sugerencias
4. Información del cliente se carga automáticamente

**Opción B: Cliente Nuevo**

1. Click en "Crear nuevo cliente"
2. Mini-formulario integrado:
   - Nombre (\*)
   - Apellido (\*)
   - Teléfono (\*)
3. Guardar y continuar

#### Paso 2: Electrodomésticos

**Opción A: Equipo Existente del Cliente**

1. Lista de equipos del cliente seleccionado
2. Seleccionar uno o varios equipos
3. Click en "Agregar al ticket"

**Opción B: Equipo Nuevo**

1. Click en "Registrar nuevo equipo"
2. Formulario rápido:
   - Tipo de electrodoméstico (\*)
   - Modelo (\*)
3. Agregar al ticket

**Gestión de Múltiples Equipos**:

- Agregar varios electrodomésticos a un mismo ticket
- Indicar problema específico para cada uno
- Asignar ubicación en taller diferente

#### Paso 3: Detalles del Servicio

1. **Problema Reportado** (\*)

   - Campo de texto amplio
   - Describir con detalle el problema
   - Lo que reporta el cliente
   - Máximo 500 caracteres

2. **Ubicación**
   - Facilita localización del equipo

Botones:

- **Volver**: Editar información
- **Guardar**: Crear el ticket
- **Guardar y Crear Reparación**: Continuar al módulo de reparaciones

### Después de Crear el Ticket

Opciones disponibles:

1. **Ver ticket creado**: Ir a detalles
2. **Crear otro ticket**: Continuar registrando

## Ver Detalles del Ticket

### Modal de Detalles Completos

#### Pestaña: Información General

**Sección Cliente**:

- Nombre completo
- Teléfonos de contacto

**Sección Equipos**:
Para cada electrodoméstico:

- Tipo, marca y modelo
- Problema reportado específico
- Ubicación

**Sección Estado del Ticket**:

- Estado actual con color
- Fecha de creación

#### Pestaña: Reparaciones

Lista de todas las reparaciones asociadas:

- Estado de cada reparación
- Técnico responsable
- Diagnóstico realizado
- Trabajos ejecutados
- Repuestos utilizados
- Costos individuales
- Fechas de inicio y fin

#### Pestaña: Pagos y Abonos

**Resumen Financiero**:

- Costo total de reparaciones
- Abonos realizados
- Saldo pendiente
- Fecha límite de pago

## Búsqueda y Filtros Avanzados

### Filtros Combinados

Combine múltiples filtros:

- Estado + Fecha
- Técnico + Prioridad
- Cliente + Estado de pago
- Fecha + Estado + Técnico

### Ordenamiento

- Más recientes primero
- Por prioridad
- Por fecha de entrega (próximos primero)
- Por monto (mayor a menor)
- Por días en taller

## Mejores Prácticas

### Para Recepcionistas

- ✅ Describir detalladamente el problema reportado
- ✅ Explicar el proceso y tiempos estimados
- ✅ Actualizar al cliente sobre cambios importantes

### Para Técnicos

- ✅ Actualizar estado del ticket regularmente
- ✅ Comunicar necesidad de repuestos inmediatamente
- ✅ Probar el equipo antes de marcar como "Reparado"

### Para Administradores

- ✅ Seguimiento de tickets con pago pendiente
- ✅ Analizar tiempos de servicio por tipo de equipo
- ✅ Balancear carga de trabajo entre técnicos
- ✅ Mantener comunicación con clientes de tickets demorados

## Consejos

💡 **Comunicación**: Mantenga al cliente informado del progreso

💡 **Seguimiento**: Revise diariamente los tickets próximos a fecha de entrega

## Solución de Problemas

### No puedo crear un ticket

- Verifique que haya seleccionado un cliente
- Asegúrese de tener al menos un electrodoméstico
- Complete todos los campos obligatorios (\*)

### El ticket no cambia de estado

- Verifique permisos de usuario
- Algunos estados requieren completar acciones previas
- Consulte con el administrador

### No encuentro un ticket

- Use búsqueda por número exacto
- Verifique filtros aplicados
- El ticket puede estar en estado "Entregado"
- Revise en "Todos" sin filtros
