# Módulo de Entregas

## Descripción General

El módulo de entregas gestiona la devolución de equipos reparados a los clientes, incluyendo el control de pagos y abonos.

## Vista Principal

### Barra de Herramientas

#### Botón Nueva Entrega

- **Ubicación**: Esquina superior derecha
- **Función**: Abre el formulario para registrar una nueva entrega
- **Permisos**: Disponible para Administradores y Recepción

#### Búsqueda

- Búsqueda en tiempo real por:
  - Nombre del cliente
  - Número de ticket
  - Electrodoméstico

#### Filtros

- **Ordenar por**:
  - Más recientes primero (predeterminado)
  - Más antiguas primero
  - Por cliente (A-Z)
  - Por número de ticket
- **Estado de pago**:
  - Todas las entregas
  - Con abonos parciales
  - Pagadas completamente

### Estadísticas del Panel

Tres tarjetas con métricas clave:

- **Total de Entregas**: Número total registrado
- **Total Recaudado**: Suma de montos pagados
- **Entregas de Hoy**: Equipos entregados hoy

### Lista de Entregas

#### Tarjeta de Entrega

Cada tarjeta muestra:

- **Número de ticket** asociado
- **Cliente**: Nombre y teléfono
- **Electrodoméstico**: Tipo entregado
- **Fecha de entrega**: Cuándo se entregó
- **Monto pagado**: Total o parcial
- **Estado de pago**: Badge indicando si está pagado completo o parcial
- **Usuario que entregó**: Quién realizó la entrega
- **Botones de acción**:
  - Ver detalles
  - Gestionar abonos (si tiene saldo pendiente)
  - Eliminar (solo Administradores)

## Crear Nueva Entrega

### Formulario de Registro

#### Paso 1: Seleccionar Ticket

1. Búsqueda de tickets activos
2. Muestra tickets con reparaciones completadas
3. Visualización de información del cliente
4. Lista de electrodomésticos del ticket

#### Paso 2: Seleccionar Electrodoméstico

1. Lista de equipos asociados al ticket
2. Mostrar si ya tienen entrega registrada
3. Seleccionar el equipo a entregar

#### Paso 3: Detalles de la Entrega

1. **Monto Pagado** (\*)

   - Campo numérico
   - Monto recibido al momento de la entrega
   - Puede ser total o parcial

#### Paso 4: Confirmación

- Botón "Registrar Entrega"

## Ver Detalles de Entrega

### Modal de Detalles Completos

#### Información General

- **Ticket asociado**: Número y fecha
- **Cliente**: Nombre completo y contacto
- **Electrodoméstico**: Tipo, marca, modelo
- **Fecha de entrega**: Cuándo se entregó
- **Entregado por**: Usuario que realizó la entrega

#### Estado de Pago

- **Costo Total**: Suma de todas las reparaciones del equipo
- **Monto Pagado**: Total de abonos + pago inicial
- **Saldo Pendiente**: Diferencia por cobrar
- **Badge de estado**: Pagado completo o con saldo pendiente

#### Historial de Abonos

Lista de todos los pagos realizados:

- Fecha y hora del abono
- Monto del abono
- Usuario que registró
- Notas del abono

#### Acciones Disponibles

- **Gestionar Abonos**: Agregar nuevos pagos parciales

## Gestión de Abonos

### Modal de Abonos

Se abre desde los detalles de la entrega mostrando:

#### Resumen del Balance

Tres columnas con:

- **Costo Total**: Suma de reparaciones
- **Monto Pagado**: Total de abonos
- **Saldo Pendiente**: Por cobrar

Badge indicando:

- ✅ Pagado Completo (verde)
- ⚠️ En Proceso de Pago (amarillo)

### Registrar Nuevo Abono

Formulario disponible si hay saldo pendiente:

1. **Monto del Abono** (\*)

   - Campo numérico
   - Mínimo: $0.01
   - Máximo: Saldo pendiente
   - Muestra el máximo permitido

2. **Notas del Abono** (opcional)

   - Observaciones
   - Método de pago
   - Referencias

3. **Botones**:
   - Cancelar
   - Registrar Abono

### Historial de Abonos

Lista cronológica mostrando:

- Monto de cada abono con ícono de dólar
- Fecha y hora exacta del registro
- Usuario que registró el abono
- Notas guardadas (si existen)

### Comportamiento Automático

- Al registrar un abono, se actualiza el balance
- Si el abono completa el pago total, el badge cambia a "Pagado Completo"
- El formulario se oculta cuando está pagado completo
- Los abonos no se pueden eliminar ni editar (integridad financiera)

## Búsqueda y Filtros

### Búsqueda por Texto

Encuentra entregas por:

- Nombre del cliente
- Número de ticket
- Tipo de electrodoméstico

### Filtro por Estado de Pago

- **Todas**: Ver todas las entregas
- **Con Abonos Parciales**: Solo entregas con saldo pendiente
- **Pagadas Completas**: Solo entregas totalmente liquidadas

### Ordenamiento

- **Más recientes primero** (predeterminado)
- **Más antiguas primero**
- **Por cliente** (alfabéticamente)
- **Por número de ticket** (descendente)

## Eliminar Entrega

### Consideraciones Importantes

**Proceso de Eliminación**:

1. Solo Administradores pueden eliminar
2. Confirmación requerida mediante diálogo
3. El electrodomestico vuelve a su estado inicial

### Diálogo de Confirmación

- Muestra información de la entrega
- Explica las consecuencias
- Opciones: Cancelar / Confirmar

## Estadísticas

### Total de Entregas

- Contador de entregas registradas según filtros aplicados
- Se actualiza dinámicamente con búsquedas y filtros

### Total Recaudado

- Suma de todos los montos pagados
- Incluye pagos iniciales y abonos
- Se calcula en tiempo real

### Entregas de Hoy

- Contador de entregas realizadas en el día actual
- Útil para control diario

## Mejores Prácticas

### Para Recepcionistas

- ✅ Verificar identidad del receptor antes de entregar
- ✅ Explicar la garantía del servicio realizado
- ✅ Registrar el pago inicial al crear la entrega

### Para Administradores

- ✅ Revisar entregas con saldo pendiente regularmente
- ✅ Hacer seguimiento de pagos atrasados
- ✅ Verificar que se registren todos los abonos
- ✅ Analizar tiempos entre reparación y entrega

## Consejos

💡 **Pagos**: Registre siempre el pago o abono inicial al crear la entrega

💡 **Abonos**: Use el sistema de abonos para pagos parciales, es más confiable que efectivo

💡 **Seguimiento**: Revise diariamente las entregas con saldo pendiente

💡 **Notas**: Documente cualquier observación sobre el equipo o la entrega

## Solución de Problemas

### No puedo crear una entrega

- **Causa**: El ticket no tiene reparaciones completadas
- **Solución**: Complete primero las reparaciones asociadas al ticket

### No aparece el electrodoméstico

- **Causa**: Ya tiene una entrega registrada
- **Solución**: Busque la entrega existente en el listado

### Error al registrar abono

- **Causa**: El monto excede el saldo pendiente
- **Solución**: Verifique el monto máximo permitido mostrado en el formulario
