
# Export de Base de Datos - Tecnoservicios J.A.

## Descripción
Este directorio contiene el export completo de la base de datos del sistema de gestión de reparaciones de Tecnoservicios J.A.

## Contenido del Export

### Archivo Principal
- `database_export.sql` - Script SQL completo para recrear toda la estructura de la base de datos

## ¿Qué incluye el export?

### 1. Extensiones de PostgreSQL
- uuid-ossp (para generar UUIDs)
- pgcrypto (para funciones criptográficas)

### 2. Funciones de Sistema
- `update_timestamp()` - Actualiza campos de timestamp automáticamente
- `update_configuracion_timestamp()` - Actualiza timestamps de configuración
- Funciones de seguridad y roles de usuario
- Funciones de negocio para manejo de inventario y estados

### 3. Estructura de Tablas

#### Tablas de Usuario
- `profiles` - Perfiles de usuario (tabla principal)
- `usuarios` - Vista de compatibilidad
- `configuracion_usuario` - Configuraciones personales
- `preferencias_usuario` - Preferencias de tema e idioma
- `notificaciones` - Sistema de notificaciones
- `sesiones_usuario` - Control de sesiones
- `auditoria` - Registro de auditoría

#### Tablas de Configuración
- `idiomas` - Idiomas disponibles
- `temas` - Temas de la aplicación
- `paletas` - Paletas de colores
- `configuracion_sistema` - Configuración general del sistema

#### Tablas de Negocio
- `cliente` - Información de clientes
- `electrodomesticos` - Equipos de los clientes
- `reparacion` - Órdenes de reparación
- `reparacion_estado` - Estados de las reparaciones
- `reparacion_detalle` - Detalles técnicos de reparaciones
- `ticket` - Sistema de tickets
- `estado_rep` - Catálogo de estados
- `tipo_reparacion` - Tipos de reparación

#### Tablas de Inventario
- `categorias_inventario` - Categorías de productos
- `productos_inventario` - Productos y stock

### 4. Vistas
- `vista_reparaciones_completas` - Vista completa de reparaciones con datos relacionados
- `vista_stock_bajo` - Vista de productos con stock bajo

### 5. Índices
Índices optimizados para mejorar el rendimiento de consultas frecuentes

### 6. Row Level Security (RLS)
Políticas de seguridad implementadas para controlar el acceso a los datos según roles de usuario:
- **Admin**: Acceso completo a todas las funciones
- **Técnico**: Acceso a funciones técnicas y detalles de reparación
- **Recepción**: Acceso básico para gestión de clientes y tickets

### 7. Triggers
- Creación automática de perfiles de usuario
- Actualización automática de timestamps
- Control de inventario en reparaciones
- Actualización automática de estados

## Datos Iniciales Incluidos

### Datos de Configuración
- Idiomas básicos (Español, Inglés, Portugués, Francés)
- Temas (Claro, Oscuro)
- Paletas de colores predefinidas
- Estados de reparación estándar
- Tipos de reparación básicos
- Configuración inicial del sistema

### Usuario Administrador
- Usuario: `admin_ja`
- Email: `admin@tecnoservicios.com`
- Nombre: Juan Administrador
- Rol: admin

**Nota**: Todos los datos de prueba han sido removidos, manteniendo únicamente los datos esenciales y el usuario administrador.

## Cómo usar el export

### Para restaurar la base de datos completa:
```sql
-- Ejecutar el archivo completo
\i database_export.sql
```

### Para restaurar solo ciertas secciones:
El archivo está organizado en secciones comentadas para facilitar la restauración parcial si es necesario.

## Notas Importantes

1. **Compatibilidad**: Este export está diseñado para PostgreSQL 12+
2. **Autenticación**: Utiliza el sistema de autenticación de Supabase
3. **Seguridad**: Todas las tablas tienen RLS habilitado
4. **Datos**: Solo incluye datos esenciales, sin datos de prueba
5. **Mantenimiento**: Las funciones y triggers están configurados para mantenimiento automático

## Estructura de Permisos

- **Anónimo**: Sin acceso directo a tablas
- **Authenticated**: Acceso controlado según políticas RLS
- **Admin**: Acceso completo para administración
- **Técnico**: Acceso a funciones técnicas
- **Recepción**: Acceso básico para operaciones diarias

## Versión
Última actualización: 2025-07-15
Sistema: Tecnoservicios J.A. - Gestión de Reparaciones v2.0
