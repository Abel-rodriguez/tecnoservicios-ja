# Módulo de Gestión de Usuarios

## Descripción General

El módulo de Gestión de Usuarios permite a los administradores crear, modificar y administrar cuentas de usuario del sistema, asignando roles y permisos específicos.

## Roles del Sistema

### Administrador (Admin)

**Permisos completos**:

- Acceso total a todos los módulos
- Gestión de usuarios
- Configuración del sistema
- Auditoría y logs
- Estadísticas avanzadas
- Exportación de datos

### Técnico

**Permisos de operación**:

- Crear y editar tickets
- Registrar reparaciones
- Actualizar estados de electrodomésticos
- Ver clientes y equipos
- Registrar entregas
- **NO puede**:
  - Eliminar registros
  - Gestionar usuarios
  - Acceder a auditoría
  - Configurar el sistema

### Recepción

**Permisos limitados**:

- Crear tickets
- Registrar clientes
- Consultar información
- **NO puede**:
  - Modificar reparaciones
  - Eliminar registros
  - Registrar entregas
  - Gestionar usuarios
  - Configurar el sistema

## Gestión de Usuarios

### Crear Nuevo Usuario

1. Haz clic en el botón "Nuevo Usuario"
2. Completa el formulario:
   - **Email**: Dirección de correo electrónico única
   - **Contraseña temporal**: Mínimo 6 caracteres
   - **Nombre**: Nombre del usuario
   - **Apellido**: Apellido del usuario
   - **Nombre de usuario**: Identificador único
   - **Rol**: Selecciona Admin, Técnico o Recepción
3. Haz clic en "Crear Usuario"
4. El usuario recibirá un email de confirmación

> 💡 **Tip**: La contraseña temporal debe ser cambiada por el usuario en su primer inicio de sesión.

### Visualizar Usuarios

#### Vista de Tarjetas

Muestra cada usuario en una tarjeta individual con:

- Foto de perfil (o iniciales)
- Nombre completo
- Email
- Rol con badge de color
- Estado (Activo/Inactivo)
- Acciones rápidas

#### Vista de Tabla

Lista compacta con columnas:

- Nombre de Usuario
- Email
- Nombre Completo
- Rol
- Estado
- Acciones

> ⚠️ **Nota**: El email no puede ser modificado una vez creado el usuario. El usuario debe crear una nueva cuenta si necesita cambiar su email.

### Ver Detalles del Usuario

Al hacer clic en "Ver Detalles" se muestra:

#### Información Personal

- Nombre completo
- Nombre de usuario
- Email
- ID de usuario

#### Estado de la Cuenta

- Rol actual
- Estado (Activo/Inactivo)
- Fecha de registro
- Último acceso

### Eliminar Usuario

> ⚠️ **ADVERTENCIA**: La eliminación es permanente e irreversible.

1. Haz clic en el ícono de eliminar (basura)
2. Lee la advertencia cuidadosamente
3. Confirma escribiendo el nombre del usuario
4. Haz clic en "Eliminar Definitivamente"

**Consecuencias**:

- Se elimina la cuenta del usuario
- Los registros creados por ese usuario se mantienen
- La auditoría se mantiene para trazabilidad
- El usuario no podrá volver a iniciar sesión

## Cambio de Contraseña

### Como Administrador

1. Accede a los detalles del usuario
2. Haz clic en "Restablecer Contraseña"
3. El usuario recibirá un email con un enlace
4. El enlace expira en 1 hora

### Como Usuario

1. Ve a tu perfil
2. Haz clic en "Cambiar Contraseña"
3. Ingresa tu contraseña actual
4. Ingresa la nueva contraseña (2 veces)
5. Guarda los cambios

**Requisitos de Contraseña**:

- Mínimo 6 caracteres
- Se recomienda incluir números y caracteres especiales
- No usar contraseñas comunes

## Mejores Prácticas

### Seguridad de Cuentas

1. **Contraseñas fuertes**: Exige contraseñas seguras a todos los usuarios
2. **Revisión periódica**: Revisa regularmente los usuarios activos
3. **Principio de menor privilegio**: Asigna solo los permisos necesarios
4. **Desactivación inmediata**: Desactiva cuentas de empleados que dejan la empresa
5. **Auditoría regular**: Revisa los logs de acceso periódicamente

### Gestión de Roles

1. **Admin**: Solo para personal de confianza con necesidad de acceso completo
2. **Técnico**: Para el personal técnico que realiza reparaciones
3. **Recepción**: Para personal que atiende clientes y crea tickets
4. **Reasignación**: Ajusta roles cuando cambien las responsabilidades

### Organización

1. **Nombres claros**: Usa nombres completos reales, no apodos
2. **Emails corporativos**: Preferiblemente emails de la empresa
3. **Documentación**: Mantén registro de quién tiene qué permisos
4. **Comunicación**: Notifica a los usuarios sobre cambios en sus cuentas

## Casos de Uso Comunes

### Alta de Nuevo Empleado

1. Crea la cuenta con rol apropiado
2. Genera contraseña temporal
3. Envía credenciales por canal seguro
4. Solicita cambio de contraseña en primer acceso
5. Capacita sobre el uso del sistema

### Cambio de Rol

1. Identifica al usuario
2. Edita su perfil
3. Cambia el rol
4. Notifica al usuario
5. Verifica que tenga los permisos correctos

### Recuperación de Cuenta

1. Usuario olvidó su contraseña
2. Usa "Restablecer Contraseña" desde el login
3. O como admin, envía link de recuperación
4. Usuario crea nueva contraseña
5. Verifica que pueda acceder

## Solución de Problemas

### Usuario No Puede Iniciar Sesión

1. Verifica que la cuenta esté activa
2. Confirma que el email esté confirmado
3. Verifica que la contraseña sea correcta
4. Revisa los logs de auditoría por intentos fallidos
5. Considera restablecer la contraseña

### Permisos Incorrectos

1. Verifica el rol asignado
2. Confirma los permisos del rol
3. Cierra sesión y vuelve a iniciar
4. Si persiste, contacta soporte técnico

### Duplicado de Usuario

- No se pueden crear dos usuarios con el mismo email
- Si intentas crear un duplicado, recibirás un error
- Verifica si el usuario ya existe antes de crear uno nuevo

## Notas de Seguridad

> 🔒 **Crítico**: Solo los administradores pueden acceder a la gestión de usuarios. Este privilegio no debe compartirse.

> ⚠️ **Importante**: Los cambios de rol son inmediatos. Verifica dos veces antes de modificar roles de usuarios activos.

> 🔐 **Cumplimiento**: Mantén registros de quién tiene acceso al sistema para cumplir con normativas de protección de datos.
