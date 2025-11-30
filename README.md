# Tecnoservicios J.A. - Sistema de Gestión de Reparaciones

Sistema completo de gestión para talleres de reparación de electrodomésticos, desarrollado con React, TypeScript, Supabase y Tailwind CSS.

## 🚀 Características Principales

- **Gestión de Clientes**: Registro completo con búsqueda avanzada y historial
- **Tickets de Servicio**: Sistema de tickets para seguimiento de reparaciones
- **Gestión de Equipos**: Registro de electrodomésticos con modelo, marca y ubicación
- **Control de Reparaciones**: Estados, diagnósticos y seguimiento técnico
- **Inventario**: Control de stock de repuestos y productos
- **Entregas**: Gestión de entregas con garantías y pagos/abonos
- **Estadísticas**: Dashboard con métricas y gráficos del negocio
- **Auditoría**: Registro completo de actividades del sistema
- **Multi-usuario**: Roles (Admin, Técnico, Recepción) con permisos específicos
- **Multi-idioma**: Español, Inglés, Francés y Portugués
- **Modo Offline**: Trabajo sin conexión con sincronización automática (Experimental y en proceso de desarollo)
- **Responsive**: Diseño adaptable para móvil, tablet y escritorio

## 📋 Requisitos Previos

- Node.js 16 o superior
- Cuenta de Supabase (gratuita)
- Cuenta de Netlify o servicio similar para deploy (opcional)

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Abel-rodriguez/tecnoservicios-ja.git
cd tecnoservicios-ja
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Copia las credenciales (Project URL y anon key)
3. Ejecuta el script SQL completo que está en `supabase/export/database_export.sql` en el SQL Editor de Supabase

**Importante**: El script `database_export.sql` incluye:

- Todas las tablas y relaciones
- Funciones de seguridad y negocio
- Políticas RLS (Row Level Security)
- Triggers automáticos
- Datos iniciales (idiomas, temas, estados)
- Usuario administrador por defecto

### 4. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_PROJECT_ID="tu-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="tu-anon-key"
VITE_SUPABASE_URL="https://tu-proyecto.supabase.co"
```

**Reemplaza los valores** con tus credenciales de Supabase.

También actualiza el archivo `src/integrations/supabase/client.ts` con tus credenciales:

```typescript
const SUPABASE_URL = "https://tu-proyecto.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "tu-anon-key";
```

### 5. Actualizar configuración de Supabase

Edita el archivo `supabase/config.toml` y reemplaza el project_id:

```toml
project_id = "tu-project-id"
```

### 6. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 👤 Usuario Administrador Inicial

El script de base de datos NO incluye usuarios por defecto. Debes crear el primer usuario administrador:

1. Ve a **Authentication** → **Users** en Supabase
2. Haz clic en **"Invite User"** o **"Add User"**
3. Ingresa un email (ejemplo: `admin@tuempresa.com`)
4. Asigna el rol `admin` en los metadata del usuario
5. El usuario recibirá un correo para establecer su contraseña

Alternativamente, puedes usar la función edge `create-user-admin` incluida en el proyecto.

## 📖 Documentación

La documentación completa del sistema está disponible en:

- `docs/es/` - Documentación en Español
- `docs/en/` - Documentación en Inglés
- `docs/fr/` - Documentación en Francés
- `docs/pt/` - Documentación en Portugués

### Guías principales:

- [00-instalacion.md](docs/es/00-instalacion.md) - Guía completa de instalación
- [01-dashboard.md](docs/es/01-dashboard.md) - Dashboard principal
- [02-clientes.md](docs/es/02-clientes.md) - Gestión de clientes
- [03-electrodomesticos.md](docs/es/03-electrodomesticos.md) - Equipos
- [04-tickets.md](docs/es/04-tickets.md) - Tickets de servicio
- [05-reparaciones.md](docs/es/05-reparaciones.md) - Reparaciones
- [06-entregas.md](docs/es/06-entregas.md) - Entregas
- [07-inventario.md](docs/es/07-inventario.md) - Inventario
- [08-estadisticas.md](docs/es/08-estadisticas.md) - Estadísticas
- [09-configuracion.md](docs/es/09-configuracion.md) - Configuración
- [10-auditoria.md](docs/es/10-auditoria.md) - Auditoría (Admin)
- [11-usuarios.md](docs/es/11-usuarios.md) - Usuarios (Admin)
- [12-offline.md](docs/es/12-offline.md) - Modo Offline

## 🚀 Despliegue en Producción

### Netlify

1. Conecta tu repositorio de GitHub a Netlify
2. Configura las variables de entorno:
   - `VITE_SUPABASE_PROJECT_ID`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_URL`
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel / Otras plataformas

Similar a Netlify, asegúrate de:

- Configurar las variables de entorno
- Build command: `npm run build`
- Output directory: `dist`

## 🛡️ Seguridad

- ✅ Row Level Security (RLS) habilitado en todas las tablas
- ✅ Políticas de acceso basadas en roles
- ✅ Autenticación con Supabase Auth
- ✅ Tokens JWT para API
- ✅ Encriptación de datos sensibles
- ✅ Auditoría completa de operaciones

## 🎨 Tecnologías

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Shadcn/ui
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Estado**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **Internacionalización**: Sistema custom i18n

## 📁 Estructura del Proyecto

```
tecnoservicios-ja/
├── docs/                      # Documentación en 4 idiomas
├── public/                    # Archivos públicos
├── src/
│   ├── assets/               # Imágenes y recursos
│   ├── components/           # Componentes React
│   │   ├── auth/            # Autenticación
│   │   ├── clients/         # Clientes
│   │   ├── common/          # Componentes comunes
│   │   ├── dashboard/       # Dashboard
│   │   ├── deliveries/      # Entregas
│   │   ├── equipment/       # Equipos
│   │   ├── inventory/       # Inventario
│   │   ├── layout/          # Layout
│   │   ├── mobile/          # Versión móvil
│   │   ├── repairs/         # Reparaciones
│   │   ├── settings/        # Configuración
│   │   ├── stats/           # Estadísticas
│   │   ├── tickets/         # Tickets
│   │   └── ui/              # UI Components (Shadcn)
│   ├── contexts/            # Contextos React
│   ├── hooks/               # Custom hooks
│   ├── integrations/        # Integraciones (Supabase)
│   ├── locales/             # Traducciones
│   ├── pages/               # Páginas principales
│   ├── services/            # Servicios
│   ├── types/               # Tipos TypeScript
│   └── utils/               # Utilidades
├── supabase/
│   ├── export/              # Export de base de datos
│   │   ├── database_export.sql  # Script SQL completo
│   │   └── README.md            # Info del export
│   ├── functions/           # Edge Functions
│   └── config.toml          # Configuración Supabase
└── package.json
```

## 🤝 Contribuir

Este es un proyecto de código abierto. Las contribuciones son bienvenidas:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 💬 Soporte

Si tienes preguntas o problemas:

1. Revisa la [documentación](docs/es/)
2. Busca en los [Issues](https://github.com/tu-usuario/tecnoservicios-ja/issues)
3. Crea un nuevo Issue si no encuentras solución

## 🙏 Agradecimientos

Desarrollado con ❤️ para talleres de reparación que necesitan un sistema completo, moderno y fácil de usar.

---

**¿Te gusta el proyecto? ¡Dale una ⭐ en GitHub!**
