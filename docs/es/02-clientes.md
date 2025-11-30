# Módulo de Clientes

## Descripción General

El módulo de clientes permite gestionar toda la información de los clientes del taller, incluyendo datos de contacto e historial de servicios.

## Vista Principal

### Barra de Herramientas

#### Botón Nuevo Cliente

- **Ubicación**: Esquina superior derecha
- **Función**: Abre el formulario para registrar un nuevo cliente
- **Permisos**: Disponible para Administradores y Recepción

#### Barra de Búsqueda

- **Ubicación**: Parte superior, centro
- **Funcionalidad**: Búsqueda en tiempo real por:
  - Nombre del cliente
  - Teléfono
  - Email
  - Dirección

#### Filtros

- **Estado**: Activos / Inactivos / Todos
- **Ordenar por**:
  - Más reciente
  - Nombre A-Z
  - Nombre Z-A
  - Más tickets

### Estadísticas

Panel superior con métricas clave:

- **Total de Clientes**: Número total de clientes registrados
- **Clientes Activos**: Con tickets o reparaciones en curso
- **Nuevos este mes**: Clientes registrados en el mes actual
- **Tasa de retorno**: Porcentaje de clientes recurrentes

### Lista de Clientes

#### Tarjeta de Cliente

Cada tarjeta muestra:

- **Nombre completo** del cliente
- **Información de contacto**:
  - Teléfono principal
- **Botones de acción**:
  - Ver detalles
  - Editar información
  - Eliminar (solo Administradores)

#### Botón de Eliminar

- **Ubicación**: Esquina superior derecha de cada tarjeta
- **Ícono**: Papelera (Trash2)
- **Comportamiento**:
  - Muestra diálogo de confirmación
  - Si el cliente tiene tickets asociados, los busca y realiza una eliminacion en cascada
  - Si no tiene relaciones, elimina los datos del cliente

## Crear Nuevo Cliente

### Formulario de Registro

#### Campos Obligatorios

1. **Nombre** (\*)

   - Nombre del cliente
   - Mínimo 2 caracteres
   - No permite números
   - Máximo 100 caracteres

2. **Apellido** (\*)

   - Apellido del cliente
   - Mínimo 2 caracteres
   - No permite números
   - Máximo 100 caracteres

3. **Teléfono** (\*)
   - Número de teléfono principal
   - Validación automática de formato

#### Campos Opcionales

1. **Teléfono Secundario**
   - Número alternativo de contacto

## Ver Detalles de Cliente

### Modal de Detalles

Muestra información completa del cliente:

- Datos personales completos
- Información de contacto
- Fecha de registro
- Notas guardadas

## Editar Cliente

### Formulario de Edición

1. Click en el botón "Editar" en la tarjeta o en detalles
2. Modificar los campos necesarios
3. Guardar cambios

### Campos Editables

- Todos los campos del formulario de creación
- El teléfono principal no se puede dejar vacío

## Eliminar Cliente

### Proceso de Eliminación

1. Click en botón de eliminar (esquina superior derecha)
2. Confirmar en el diálogo
3. Cliente eliminado permanentemente

### Confirmación de Eliminación

- **Título**: "¿Eliminar cliente?"
- **Descripción**: Explica las consecuencias de la acción
- **Opciones**:
  - Cancelar (botón secundario)
  - Confirmar eliminación (botón destructivo)

## Búsqueda Avanzada

### Filtros Disponibles

### Ordenamiento

Opciones de orden:

- Alfabético (A-Z / Z-A)
- Más recientes primero
- Más antiguos primero
- Mayor número de tickets

## Mejores Prácticas

### Para Recepcionistas

- ✅ Verificar si el cliente ya existe antes de crear uno nuevo
- ✅ Mantener actualizada la información de contacto

### Para Administradores

- ✅ Revisar periódicamente clientes duplicados
- ✅ Verificar calidad de datos registrados

## Consejos

💡 **Búsqueda rápida**: Use la barra de búsqueda en lugar de scroll para encontrar clientes

💡 **Actualización**: Pida a los clientes actualizar su información de contacto en cada visita

## Solución de Problemas

### No encuentro un cliente

- **Causa**: Filtros aplicados o cliente inactivo
- **Solución**: Revise filtros y use "Mostrar todos"
