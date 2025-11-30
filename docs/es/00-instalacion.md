# Guía de Instalación - Tecnoservicios J.A.

Esta guía te ayudará a instalar y configurar el sistema de gestión de reparaciones Tecnoservicios J.A. desde cero.

## Tabla de Contenidos
- [Requisitos Previos](#requisitos-previos)
- [1. Configuración de Supabase](#1-configuración-de-supabase)
- [2. Instalación de la Base de Datos](#2-instalación-de-la-base-de-datos)
- [3. Despliegue en Netlify](#3-despliegue-en-netlify)
- [4. Configuración del Dominio Personalizado](#4-configuración-del-dominio-personalizado)
- [5. Primeros Pasos](#5-primeros-pasos)

---

## Requisitos Previos

Antes de comenzar, asegúrate de tener:

- Una cuenta de GitHub (gratuita)
- Una cuenta de Supabase (gratuita)
- Una cuenta de Netlify (gratuita)
- (Opcional) Un dominio personalizado si deseas usar tu propia URL

---

## 1. Configuración de Supabase

### 1.1 Crear un Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) e inicia sesión
2. Haz clic en **"New Project"**
3. Completa los datos:
   - **Name**: `tecnoservicios-ja` (o el nombre que prefieras)
   - **Database Password**: Guarda esta contraseña en un lugar seguro
   - **Region**: Selecciona la región más cercana a tus usuarios
   - **Pricing Plan**: Free tier es suficiente para empezar
4. Haz clic en **"Create new project"** y espera 2-3 minutos

### 1.2 Obtener las Credenciales

Una vez creado el proyecto:

1. Ve a **Settings** → **API** en el menú lateral
2. Copia y guarda estos valores:
   - **Project URL**: `https://tuproyecto.supabase.co`
   - **anon public key**: Una clave larga que empieza con `eyJ...`
   - **service_role key**: Otra clave larga (¡mantén esto en secreto!)

---

## 2. Instalación de la Base de Datos

### 2.1 Ejecutar el Script de Exportación

El proyecto incluye un script SQL completo en `supabase/export/database_export.sql` que crea toda la estructura necesaria.

1. En tu proyecto de Supabase, ve a **SQL Editor**
2. Haz clic en **"New Query"**
3. Copia el contenido completo del archivo `database_export.sql` del proyecto
4. Pégalo en el editor SQL de Supabase
5. Haz clic en **"Run"** (puede tardar 1-2 minutos)
6. Verifica que no haya errores en la consola

### 2.2 Verificar la Instalación

1. Ve a **Table Editor** en Supabase
2. Deberías ver todas estas tablas:
   - `profiles` - Perfiles de usuario
   - `cliente` - Clientes
   - `electrodomesticos` - Equipos
   - `ticket` - Tickets de servicio
   - `reparacion` - Reparaciones
   - `reparacion_detalle` - Detalles de reparación
   - `entregas` - Entregas completadas
   - `productos_inventario` - Inventario
   - Y más...

### 2.3 Crear el Usuario Administrador Inicial

El script ya incluye un usuario admin por defecto:
- **Email**: `admin@tecnoservicios.com`
- **Usuario**: `admin_ja`

Para acceder, necesitas configurar la autenticación:

1. Ve a **Authentication** → **Email Templates** en Supabase
2. Personaliza las plantillas de correo (opcional)
3. Ve a **Authentication** → **Users**
4. Haz clic en **"Invite User"**
5. Ingresa el email del administrador
6. El usuario recibirá un correo para establecer su contraseña

### 2.4 Configurar Row Level Security (RLS)

El script ya configura las políticas RLS automáticamente. Para verificar:

1. Ve a **Authentication** → **Policies**
2. Verifica que cada tabla tenga políticas activas
3. Las políticas están diseñadas para tres roles:
   - **admin**: Acceso completo
   - **tecnico**: Acceso a funciones técnicas
   - **recepcion**: Acceso a gestión básica

---

## 3. Despliegue en Netlify

### 3.1 Conectar el Repositorio

1. Ve a [netlify.com](https://netlify.com) e inicia sesión
2. Haz clic en **"Add new site"** → **"Import an existing project"**
3. Selecciona **GitHub** y autoriza a Netlify
4. Busca tu repositorio `tecnoservicios-ja`
5. Haz clic en el repositorio para seleccionarlo

### 3.2 Configurar las Variables de Entorno

En la configuración del sitio:

1. Ve a **Site settings** → **Environment variables**
2. Haz clic en **"Add a variable"** y agrega:

```
VITE_SUPABASE_URL=https://tuproyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

⚠️ **Importante**: Reemplaza los valores con los que copiaste de Supabase en el paso 1.2

### 3.3 Configurar el Build

En la configuración de build:

- **Base directory**: (dejar vacío)
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: (dejar vacío)

### 3.4 Desplegar

1. Haz clic en **"Deploy site"**
2. Netlify comenzará a construir tu sitio (tarda 2-5 minutos)
3. Una vez completado, verás un enlace como: `https://random-name-123456.netlify.app`

### 3.5 Verificar el Despliegue

1. Haz clic en el enlace de tu sitio
2. Deberías ver la página de login
3. Intenta iniciar sesión con el usuario admin que creaste
4. Si hay problemas, revisa los logs en **Deploys** → **Deploy log**

---

## 4. Configuración del Dominio Personalizado

### 4.1 Configurar el Dominio en Netlify

Si tienes un dominio propio (ejemplo: `miempresa.com`):

1. En tu sitio de Netlify, ve a **Domain settings**
2. Haz clic en **"Add custom domain"**
3. Ingresa tu dominio: `miempresa.com`
4. Netlify te mostrará los registros DNS necesarios

### 4.2 Configurar los Registros DNS

En el panel de tu proveedor de dominios (GoDaddy, Namecheap, etc.):

1. Busca la sección **DNS** o **DNS Management**
2. Agrega un registro **A** con estos valores:
   - **Type**: A
   - **Name**: @ (o dejar vacío)
   - **Value**: La IP que te dio Netlify
   - **TTL**: 3600 (o automático)

3. Para el subdominio www, agrega un registro **CNAME**:
   - **Type**: CNAME
   - **Name**: www
   - **Value**: `tu-sitio.netlify.app`
   - **TTL**: 3600

### 4.3 Esperar la Propagación

1. Los cambios DNS pueden tardar de 24 a 48 horas
2. Puedes verificar en [whatsmydns.net](https://www.whatsmydns.net/)
3. Netlify configurará automáticamente el certificado SSL (HTTPS)

### 4.4 Configurar HTTPS

1. Ve a **Domain settings** → **HTTPS**
2. Netlify activará automáticamente **Let's Encrypt certificate**
3. Espera unos minutos y tu sitio tendrá HTTPS

---

## 5. Primeros Pasos

### 5.1 Primer Inicio de Sesión

1. Ve a tu dominio (ejemplo: `https://miempresa.com`)
2. Ingresa las credenciales del admin:
   - **Usuario**: `admin_ja`
   - **Contraseña**: La que configuraste al crear el usuario
3. Deberías ver el Dashboard principal

### 5.2 Configurar la Empresa

1. Ve a **Configuración** → **Empresa**
2. Completa los datos:
   - Nombre de la empresa
   - RUC/NIT
   - Dirección
   - Teléfono
   - Email de contacto
3. Guarda los cambios

### 5.3 Crear Usuarios Adicionales

1. Ve a **Configuración** → **Usuarios**
2. Haz clic en **"Nuevo Usuario"**
3. Completa los datos:
   - Nombre y Apellido
   - Email
   - Usuario
   - Rol (admin/tecnico/recepcion)
4. El usuario recibirá un correo para establecer su contraseña

### 5.4 Configurar el Inventario (Opcional)

Si usarás el módulo de inventario:

1. Ve a **Inventario** → **Categorías**
2. Crea categorías para tus productos (ej: "Repuestos", "Herramientas")
3. Ve a **Inventario** → **Nuevo Producto**
4. Agrega tus productos iniciales

### 5.5 Configurar Estados de Reparación

El sistema ya incluye estados predeterminados:
- Pendiente
- En Diagnóstico
- Esperando Repuesto
- En Proceso
- Reparado
- Listo para Entrega
- Irreparable

Puedes personalizarlos en la base de datos si es necesario.

---

## Solución de Problemas Comunes

### Error de conexión a Supabase

**Síntoma**: "Failed to fetch" o errores de red

**Solución**:
1. Verifica que las variables de entorno sean correctas
2. Asegúrate de que el proyecto de Supabase esté activo
3. Revisa que la URL incluya `https://` al inicio

### Error de autenticación

**Síntoma**: No se puede iniciar sesión

**Solución**:
1. Verifica que el usuario exista en Supabase → Authentication → Users
2. Asegúrate de que el email esté verificado
3. Revisa las políticas RLS en las tablas `profiles` y `usuarios`

### Errores de permisos

**Síntoma**: "Permission denied" o "RLS policy violation"

**Solución**:
1. Verifica que el usuario tenga el rol correcto en la tabla `profiles`
2. Revisa las políticas RLS en la tabla específica
3. Asegúrate de que `auth.uid()` coincida con el usuario logueado

### El sitio no carga después del despliegue

**Síntoma**: Página en blanco o error 404

**Solución**:
1. Revisa los logs de build en Netlify
2. Verifica que el comando de build sea correcto (`npm run build`)
3. Asegúrate de que el directorio de publicación sea `dist`
4. Verifica que todas las dependencias estén instaladas

---

## Actualizaciones Futuras

Para actualizar el sistema cuando haya nuevas versiones:

1. **Pull del repositorio**: Obtén los últimos cambios del código
2. **Push a GitHub**: Sube los cambios a tu repositorio
3. **Netlify Auto-Deploy**: Netlify detectará y desplegará automáticamente
4. **Migraciones de BD**: Si hay cambios en la base de datos, ejecuta los scripts SQL en Supabase

---

## Recursos Adicionales

- [Documentación de Supabase](https://supabase.com/docs)
- [Documentación de Netlify](https://docs.netlify.com)
- [Guía de PostgreSQL](https://www.postgresql.org/docs/)
- [Comunidad de Supabase en Discord](https://discord.supabase.com)

---

## Soporte

Si tienes problemas durante la instalación:

1. Revisa esta guía cuidadosamente
2. Consulta la documentación de las otras secciones
3. Contacta al equipo de desarrollo

¡Bienvenido a Tecnoservicios J.A.! 🎉
