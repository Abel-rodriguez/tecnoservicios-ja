# Guía de Usuario - Tecnoservicios J.A.

Bienvenido a la guía de usuario del Sistema de Gestión de Reparaciones de Tecnoservicios J.A.

## Contenido

1. Introducción
2. Módulos del Sistema
3. Guías por Módulo
4. Funcionalidades Principales

## Introducción

Este sistema está diseñado para gestionar de manera integral todas las operaciones de un taller de reparación de electrodomésticos, desde el registro de clientes hasta la entrega final de equipos reparados.

### Roles de Usuario

El sistema cuenta con tres roles principales con diferentes niveles de acceso:

- **Administrador**: Acceso completo a todas las funcionalidades, gestión de usuarios, configuración del sistema y reportes avanzados
- **Técnico**: Acceso a reparaciones, actualización de estados y consulta de información
- **Recepción**: Gestión de clientes, creación de tickets, registro de entregas y consulta de información básica

## Módulos del Sistema

1. **Dashboard** - Panel principal con resumen del estado del taller
2. **Clientes** - Gestión completa de clientes
3. **Electrodomésticos** - Registro y seguimiento de equipos
4. **Tickets** - Sistema de órdenes de servicio
5. **Reparaciones** - Gestión de trabajos de reparación
6. **Entregas** - Control de entregas con sistema de pagos y abonos
7. **Inventario** - Gestión de repuestos y stock (en desarrollo)
8. **Estadísticas** - Análisis y reportes exportables
9. **Configuración** - Ajustes del sistema y gestión de usuarios

## Funcionalidades Principales

### Gestión de Clientes

- Registro completo con información de contacto
- Búsqueda rápida por nombre o teléfono
- Eliminación en cascada
- Validación de campos con reglas de negocio

### Gestión de Electrodomésticos

- Registro de equipos con información detallada
- Vinculación automática con clientes
- Seguimiento de ubicación y fallas
- Filtrado por cliente, estado y fecha

### Sistema de Tickets

- Creación de órdenes de servicio
- Vinculación con cliente y electrodomésticos
- Seguimiento del estado
- Visualización de detalles completos

### Gestión de Reparaciones

- Registro de trabajos de reparación
- Vinculación con tickets
- Seguimiento de costos
- Actualización de estados
- Filtrado avanzado

### Control de Inventario

- Gestión de productos y categorías
- Control de stock básico
- Registro de repuestos

### Sistema de Entregas

- Registro de entregas con información del ticket
- Sistema de pagos con abonos parciales
- Cálculo automático de saldos
- Historial de pagos completo

### Estadísticas y Reportes

- Gráficos de reparaciones mensuales y semanales
- Filtros por fecha y usuario
- Exportación en PDF, Excel y Word
- Reportes individuales por usuario

## Navegación

### Escritorio

Use el menú lateral izquierdo para acceder a los diferentes módulos. El menú puede colapsarse para ganar espacio en pantalla.

### Móvil

- Acceda al menú mediante el botón de hamburguesa (☰) en la esquina superior izquierda
- Interfaz adaptativa optimizada para pantallas táctiles

## Funcionalidades Transversales

### Búsqueda Global

La mayoría de módulos incluyen:

- Búsqueda en tiempo real
- Filtros múltiples combinables
- Ordenamiento personalizable

### Permisos y Seguridad

- Control de acceso basado en roles
- Eliminación inteligente con soft delete
- Protección de integridad de datos
- Validación de campos en formularios

### Integración entre Módulos

Los módulos están conectados entre sí:

- Clientes → Electrodomésticos → Tickets → Reparaciones → Entregas
- Todo → Estadísticas y Reportes

## Características Especiales

### Soft Delete Inteligente

El sistema protege la integridad de datos:

- Si un cliente tiene tickets, no se elimina físicamente
- Los registros marcados como "eliminados" no aparecen en búsquedas normales pero mantienen las relaciones
- Protege el historial de operaciones

### Sistema de Abonos

Manejo de pagos parciales:

- Registro de múltiples abonos por entrega
- Cálculo automático de saldos
- Historial completo de pagos
- Integridad financiera protegida

### Validación de Formularios

- Campos obligatorios claramente marcados
- Validación en tiempo real
- Mensajes de error descriptivos
- Prevención de datos inconsistentes

## Consejos Generales

💡 **Filtros**: Use múltiples filtros combinados para búsquedas más precisas

💡 **Búsqueda**: La búsqueda es en tiempo real, no necesita presionar Enter

💡 **Actualizaciones**: Use el botón de refrescar (🔄) cuando necesite datos actualizados

💡 **Exportación**: En Estadísticas puede exportar datos en varios formatos

💡 **Validación**: Preste atención a los mensajes de validación al llenar formularios

## Solución de Problemas Generales

### El sistema está lento

- Refresque la página (F5)
- Limpie la caché del navegador
- Verifique su conexión a internet

### No veo datos recientes

- Use el botón de refrescar (🔄) en el módulo
- Verifique que no haya filtros activos limitando los resultados

### Error al guardar cambios

- Verifique que todos los campos obligatorios (\*) estén completos
- Revise los mensajes de validación en rojo
- Asegúrese de tener permisos para la operación
- Contacte al administrador si el error persiste

### No encuentro un registro

- Verifique los filtros aplicados
- El registro puede haber sido eliminado (soft delete)
- Use la búsqueda con diferentes términos

## Soporte

Para soporte técnico o consultas sobre el uso del sistema:

- Contacte al administrador del sistema
- Revise esta guía para funcionalidades específicas
- Consulte las guías individuales de cada módulo

## Actualizaciones

Esta guía corresponde al estado actual del sistema y se actualizará conforme se agreguen nuevas funcionalidades.

**Última actualización**: 2025-11-28
**Versión del Sistema**: 1.0.0
