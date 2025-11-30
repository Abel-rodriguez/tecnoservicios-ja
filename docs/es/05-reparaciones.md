# Módulo de Reparaciones

## Descripción General

El módulo de reparaciones gestiona el trabajo técnico realizado en cada equipo. Una reparación está siempre asociada a un ticket y contiene el diagnóstico, trabajos realizados, repuestos utilizados y costos.

## Vista Principal

### Barra de Herramientas

#### Botón Nueva Reparación

- **Ubicación**: Esquina superior derecha
- **Función**: Inicia el proceso de creación de una nueva reparación
- **Permisos**: Administradores y Técnicos

#### Búsqueda

- Por número de ticket asociado
- Por cliente
- Por tipo de electrodoméstico
- Por estado de reparación

### Lista de Reparaciones

#### Tarjeta de Reparación

Cada tarjeta muestra:

**Encabezado**:

- **Estado de la reparación** con badge de color
- **Fecha de inicio**

**Información del Equipo**:

- Tipo de electrodoméstico con ícono
- Marca y modelo
- Ubicación en taller

**Información del Cliente**:

- Nombre del propietario
- Teléfono de contacto

**Detalles Técnicos**:

- Diagnóstico (resumen)
- Técnico asignado con avatar
- Progreso visual (barra de progreso)

**Costos**:

- Mano de obra
- Repuestos
- Total

**Acciones**:

- Ver detalles completos
- Editar reparación
- Agregar repuestos
- Marcar como completada
- Eliminar

## Crear Nueva Reparación

### Paso 1: Seleccionar Ticket

**Desde un Ticket Existente**

1. Click en "Nueva Reparación"
2. Buscar y seleccionar ticket
3. Ver información del equipo
4. Continuar al formulario

### Paso 2: Diagnóstico

1. **Diagnóstico Técnico** (\*)

   - Campo de texto amplio
   - Describir problema identificado
   - Causa raíz del fallo
   - Estado de componentes principales
   - Máximo 1000 caracteres

2. **Repuestos Necesarios**
   - Búsqueda en inventario
   - Lista de partes requeridas
   - Verificar disponibilidad
   - Costo estimado

### Paso 3: Cotización

1. **Costo de Mano de Obra** (\*)

   - Campo numérico
   - Según tarifa estándar o personalizada
   - Puede incluir horas estimadas

2. **Costo de Repuestos**

   - Calculado automáticamente de inventario
   - Editable si hay precios especiales
   - Suma total de partes

### Paso 4: Confirmación

- Resumen completo de la reparación
- Verificar costos
- Comienza la reparación

## Ver Detalles de Reparación

### Modal de Detalles Completos

#### Pestaña: Información General

**Sección Ticket Asociado**:

- Número de ticket
- Cliente
- Fecha de ingreso del equipo

**Sección Equipo**:

- Tipo, marca y modelo
- Ubicación

### Actualizaciones Automáticas de Estado

El sistema cambia automáticamente el estado en ciertos eventos:

- Al entrar al modulo: → "En Diagnóstico"
- Al agregar diagnóstico y costos: → "Presupuesto"
- Al marcar todos los trabajos completos: → "Reparado"

## Editar Reparación

## Eliminar Reparación

1. Confirmación requerida
2. Eliminación permanente, el electrodomestico vuelve a su estado inicial
3. Registro en auditoría

## Gestión de Repuestos

### Agregar Repuesto desde Inventario

1. En detalles de reparación: "Agregar Repuesto"
2. Campo de búsqueda:
   - Por código
   - Por nombre
   - Por categoría
3. Seleccionar repuesto
4. Especificar cantidad
5. Verificar disponibilidad en stock
6. Confirmar agregado

### Repuesto No Disponible

Si el repuesto no está en inventario:

1. Opción "Agregar repuesto externo"
2. Formulario rápido:
   - Nombre del repuesto
   - Proveedor
   - Costo
   - Cantidad
3. No afecta inventario interno
4. Se registra como "Externo"

## Pruebas y Verificación

### Antes de Marcar como Completada

Lista de verificación:

- ☑️ Todos los trabajos registrados
- ☑️ Repuestos documentados
- ☑️ Equipo probado y funcional
- ☑️ Limpieza realizada

### Proceso de Prueba

1. Realizar pruebas de funcionamiento
2. Verificar que se solucionó el problema original
3. Probar todas las funciones del equipo
4. Documentar resultados
5. Agregar fotos de prueba
6. Marcar como "Reparado"

## Mejores Prácticas

### Para Técnicos

- ✅ Documentar exhaustivamente el diagnóstico
- ✅ Registrar actividades en tiempo real
- ✅ Verificar calidad antes de completar
- ✅ Probar todas las funciones del equipo
- ✅ Limpiar el equipo antes de entregar

### Para Administradores

- ✅ Balancear carga de trabajo
- ✅ Verificar costos vs. presupuesto
- ✅ Analizar repuestos más utilizados
- ✅ Monitorear reclamos de garantía
- ✅ Evaluar satisfacción del cliente

### Para Recepción

- ✅ Comunicar estado al cliente regularmente
- ✅ Avisar cuando se necesite aprobación de costos
- ✅ Notificar cuando esté listo para entrega
- ✅ Explicar garantía al entregar

## Consejos

💡 **Diagnóstico**: Invierta tiempo en un buen diagnóstico para evitar sorpresas

💡 **Comunicación**: Mantenga informado al cliente sobre el progreso

💡 **Repuestos**: Verifique disponibilidad antes de prometer fechas

💡 **Pruebas**: Pruebe exhaustivamente antes de marcar como completada

💡 **Garantía**: Sea claro sobre qué cubre la garantía

## Solución de Problemas

### No puedo agregar repuesto

- Verifique que el repuesto exista en inventario
- Confirme que hay stock disponible
- Si es externo, use la opción correspondiente

### Error al marcar como completada

- Verifique lista de verificación
- Asegúrese de tener diagnóstico y trabajos registrados
- Confirme que hay al menos un repuesto o actividad
