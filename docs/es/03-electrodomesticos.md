# Módulo de Electrodomésticos

## Descripción General

Gestiona el registro y seguimiento de todos los electrodomésticos de los clientes del taller.

## Vista Principal

### Barra de Herramientas

#### Búsqueda

- Búsqueda en tiempo real por:
  - Nombre del electrodoméstico
  - Ubicación
  - Nombre del cliente
  - Modelo

#### Filtros Disponibles

- **Por Estado**: Con fallas / Sin fallas / Todos
- **Por Fecha**: Hoy / Esta semana / Este mes / Todos
- **Ordenar por**:
  - Nombre A-Z / Z-A
  - Fecha más reciente / más antigua
  - Cliente
  - Fallas primero

#### Botón Refrescar

- Actualiza la lista de electrodomésticos
- Muestra mensaje de confirmación

### Estadísticas

Panel con métricas clave:

- **Total de Electrodomésticos**: Equipos registrados
- **Con Fallas**: Equipos que reportan problemas
- **Funcionando**: Equipos sin fallas registradas
- **Nuevos este Mes**: Equipos registrados en el mes actual

### Lista de Equipos

#### Tarjeta de Electrodoméstico

Cada tarjeta muestra:

- **Tipo de electrodoméstico**
- **Marca y modelo**
- **Información del propietario**:
  - Nombre del cliente
  - Teléfono de contacto
- **Estado actual**:
  - Badge de estado
  - Ubicación
- **Botones de acción**:
  - Ver detalles
  - Editar información
  - Eliminar (solo Administradores)

## Ver Detalles de Electrodoméstico

### Modal de Detalles

Muestra:

- Toda la información técnica del equipo
- Datos del propietario
- Estado y ubicación actual
- Fecha de registro

## Editar Electrodoméstico

### Formulario de Edición

1. Click en "Editar" desde la tarjeta o detalles
2. Modificar los campos necesarios
3. Actualizar ubicación si cambió
4. Guardar cambios

### Campos Editables

- Toda la información técnica
- Estado y ubicación
- **No editable**: Cliente propietario

## Eliminar Electrodoméstico

### Proceso de Eliminación

#### Verificación Automática

El sistema verifica:

- ¿Tiene tickets asociados?
- ¿Tiene reparaciones activas?

#### Caso 1: Sin dependencias

- Eliminación completa del registro
- Confirmación requerida

#### Caso 2: Con tickets/reparaciones

- Elimina la informacion guardada de dicho electrodomestico unicamente

### Diálogo de Confirmación

Muestra:

- Tipo y modelo del equipo
- Propietario
- Advertencia sobre historial asociado
- Botones: Cancelar / Confirmar

## Gestión de Ubicación

## Búsqueda Avanzada

### Por Tipo de Equipo

Filtrar por categorías específicas

### Por Cliente

- Ver todos los equipos de un cliente específico

### Por Estado

- **En taller**: Equipos actualmente en servicio
- **Entregados**: Equipos fuera del taller

## Mejores Prácticas

### Para Recepción

- ✅ Registrar todos los detalles del equipo al ingreso
- ✅ Anotar todos los accesorios que vienen con el equipo
- ✅ Asignar ubicación clara en el taller

### Para Técnicos

- ✅ Documentar problemas encontrados
- ✅ Actualizar estado del equipo durante reparación

### Para Administradores

- ✅ Mantener actualizado catálogo de tipos de equipos
- ✅ Depurar registros obsoletos

## Consejos

💡 **Ubicación**: Use un sistema de ubicación consistente en el taller

💡 **Accesorios**: Liste todos los accesorios que vienen con el equipo

## Solución de Problemas

### No encuentro un electrodoméstico

- Verifique los filtros aplicados
- Busque por cliente propietario
- Revise en "Todos" incluyendo entregados
