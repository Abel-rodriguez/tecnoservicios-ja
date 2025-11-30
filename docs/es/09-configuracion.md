# Módulo de Configuración

## Descripción General

Permite personalizar el sistema según las necesidades del taller y gestionar usuarios y permisos.

## Secciones de Configuración

### Mi Perfil

Información personal del usuario actual:

- **Datos Personales**:

  - Nombre
  - Apellido
  - Nombre de usuario
  - Email
  - Rol asignado

- **Cambiar Contraseña**:
  - Contraseña actual (requerida)
  - Nueva contraseña
  - Confirmar nueva contraseña
  - Validación de seguridad

### Preferencias de Usuario

Personalización de la experiencia:

#### Tema

- **Tema del Sistema**:
  - Claro
  - Oscuro
  - Predeterminado del sistema

#### Idioma

- **Idioma de la Interfaz**:
  - Español (predeterminado)
  - Inglés
  - Portugués
  - Francés

#### Configuración Visual

- Guardado automático de preferencias
- Aplicación inmediata de cambios
- Sincronización entre dispositivos

### Información de la Empresa (Solo Administradores)

Datos del taller:

- **Nombre de la Empresa**
- **Dirección**
- **Teléfono de Contacto**
- **Email Corporativo**

### Configuración de WhatsApp (Solo Administradores)

Integración de mensajería:

- **API de WhatsApp**:

  - Token de acceso
  - Número de teléfono del negocio
  - ID de la aplicación

- **Plantillas de Mensajes**:

  - Mensaje de ingreso de equipo
  - Notificación de reparación completada
  - Recordatorio de entrega
  - Solicitud de pago

- **Configuración de Envío**:
  - Activar/desactivar notificaciones automáticas
  - Horarios permitidos de envío
  - Tipos de notificaciones habilitadas

### Gestión de Usuarios (Solo Administradores)

Administración completa de usuarios del sistema:

#### Crear Usuario Nuevo

1. Click en "Nuevo Usuario"
2. Formulario de creación:
   - **Nombre** (\*): Nombre del usuario
   - **Apellido** (\*): Apellido del usuario
   - **Nombre de usuario** (\*): Para login
   - **Email** (\*): Correo electrónico
   - **Contraseña** (\*): Contraseña inicial
   - **Rol** (\*): Seleccionar rol
     - Administrador
     - Técnico
     - Recepción
3. Guardar usuario

#### Lista de Usuarios

Tabla con todos los usuarios registrados mostrando:

- Nombre completo
- Nombre de usuario
- Email
- Rol asignado
- Estado (Activo/Inactivo)
- Fecha de creación
- Acciones disponibles

#### Editar Usuario

- Modificar información personal
- Cambiar rol asignado
- Actualizar email
- Resetear contraseña

#### Eliminar Usuario

- Confirmación requerida

## Gestión de Roles

### Administrador

Acceso completo:

- Gestión de usuarios
- Configuración global del sistema
- Acceso a todos los módulos
- Reportes avanzados
- Exportación de datos
- Modificación de configuración
- Eliminación de registros

### Técnico

Acceso técnico:

- Gestión de reparaciones
- Actualización de estados
- Registro de trabajos realizados
- Consulta de inventario
- Uso de repuestos
- Visualización de tickets asignados
- Acceso limitado a configuración

### Recepción

Acceso operativo:

- Gestión de clientes
- Creación de tickets
- Registro de entregas
- Consulta de reparaciones
- Registro de pagos básicos
- Visualización de información

## Mejores Prácticas

### Para Administradores

- ✅ Revisar usuarios regularmente
- ✅ Asignar roles según funciones reales
- ✅ Cambiar contraseñas periódicamente
- ✅ Mantener actualizada información de empresa
- ✅ Configurar notificaciones WhatsApp apropiadas
- ✅ Revisar permisos de usuarios frecuentemente

### Para Todos los Usuarios

- ✅ Usar contraseñas seguras
- ✅ No compartir credenciales
- ✅ Cerrar sesión al terminar
- ✅ Mantener actualizada información personal
- ✅ Reportar problemas de seguridad

## Consejos

💡 **Roles**: Asigne el rol mínimo necesario para cada función

💡 **Permisos**: Revise y actualice permisos al cambiar funciones

💡 **Configuración**: Documente cambios importantes en configuración

## Solución de Problemas

### No puedo acceder a configuración

- **Causa**: Permisos insuficientes
- **Solución**: Solo Admin tiene acceso completo a configuración

### Error al cambiar contraseña

- **Causa**: Contraseña actual incorrecta o nueva contraseña no cumple requisitos
- **Solución**: Verifique contraseña actual y requisitos de seguridad

### Configuración de WhatsApp no funciona

- **Causa**: Token inválido o configuración incorrecta
- **Solución**: Verifique credenciales de API y configuración
