
-- =====================================================
-- EXPORT COMPLETO DE BASE DE DATOS SUPABASE
-- Tecnoservicios J.A. - Sistema de Gestión de Reparaciones
-- Fecha de Export: $(date)
-- =====================================================

-- =====================================================
-- EXTENSIONES
-- =====================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- FUNCIONES DE UTILIDAD
-- =====================================================

-- Función para actualizar timestamp
CREATE OR REPLACE FUNCTION public.update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Función para actualizar configuración timestamp
CREATE OR REPLACE FUNCTION public.update_configuracion_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.fecha_actualizacion = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- FUNCIONES DE SEGURIDAD Y ROLES
-- =====================================================

-- Función para obtener el rol del usuario actual
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN (
    SELECT rol 
    FROM profiles 
    WHERE id = auth.uid()
    AND activo = true
  );
END;
$$;

-- Función para verificar si el usuario es admin
CREATE OR REPLACE FUNCTION public.is_user_admin()
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN public.get_user_role() = 'admin';
END;
$$;

-- Función para verificar si el usuario es técnico o admin
CREATE OR REPLACE FUNCTION public.is_user_tecnico()
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN public.get_user_role() IN ('admin', 'tecnico');
END;
$$;

-- Función para verificar si el usuario es recepcionista o superior
CREATE OR REPLACE FUNCTION public.is_user_recepcion()
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN public.get_user_role() IN ('admin', 'tecnico', 'recepcion');
END;
$$;

-- Funciones de compatibilidad
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN public.get_user_role() = 'admin';
END;
$$;

CREATE OR REPLACE FUNCTION public.is_tecnico()
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN public.get_user_role() IN ('admin', 'tecnico');
END;
$$;

-- Función para obtener perfil de usuario actual
CREATE OR REPLACE FUNCTION public.get_current_user_profile()
RETURNS profiles
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN (
    SELECT profiles.* 
    FROM public.profiles 
    WHERE profiles.id = auth.uid()
    AND profiles.activo = true
  );
END;
$$;

-- Función para obtener rol de usuario actual
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS text
LANGUAGE plpgsql
STABLE SECURITY DEFINER
AS $$
BEGIN
  RETURN (
    SELECT profiles.rol 
    FROM public.profiles 
    WHERE profiles.id = auth.uid()
    AND profiles.activo = true
  );
END;
$$;

-- =====================================================
-- TABLA DE PERFILES DE USUARIO
-- =====================================================
CREATE TABLE public.profiles (
    id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    usuario_id SERIAL UNIQUE,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'recepcion',
    activo BOOLEAN DEFAULT true,
    fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    auth_user_id UUID,
    PRIMARY KEY (id)
);

-- =====================================================
-- TABLAS DE CONFIGURACIÓN DEL SISTEMA
-- =====================================================

-- Tabla de idiomas
CREATE TABLE public.idiomas (
    idioma_id SERIAL PRIMARY KEY,
    idioma_nombre VARCHAR(100) NOT NULL,
    idioma_codigo VARCHAR(10) NOT NULL UNIQUE
);

-- Tabla de temas
CREATE TABLE public.temas (
    tema_id SERIAL PRIMARY KEY,
    tema_nombre VARCHAR(100) NOT NULL,
    tema_valor VARCHAR(50) NOT NULL UNIQUE
);

-- Tabla de paletas de colores
CREATE TABLE public.paletas (
    paleta_id SERIAL PRIMARY KEY,
    paleta_nombre VARCHAR(100) NOT NULL UNIQUE,
    paleta_primario VARCHAR(7) NOT NULL,
    paleta_secundario VARCHAR(7) NOT NULL,
    paleta_acento VARCHAR(7) NOT NULL
);

-- Tabla de estados de reparación
CREATE TABLE public.estado_rep (
    est_rep_id SERIAL PRIMARY KEY,
    est_rep_estado TEXT NOT NULL UNIQUE
);

-- Tabla de tipos de reparación
CREATE TABLE public.tipo_reparacion (
    tipo_id INTEGER NOT NULL PRIMARY KEY,
    tipo_nombre VARCHAR(100) NOT NULL,
    tipo_descripcion TEXT
);

-- Configuración del sistema
CREATE TABLE public.configuracion_sistema (
    config_id SERIAL PRIMARY KEY,
    nombre_empresa VARCHAR(200) NOT NULL DEFAULT 'Tecnoservicios J.A.',
    ruc VARCHAR(20),
    direccion TEXT,
    telefono VARCHAR(20),
    email VARCHAR(100),
    logo_url VARCHAR(500),
    ultima_actualizacion TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TABLAS DE USUARIOS Y CONFIGURACIONES
-- =====================================================

-- Vista de usuarios (para compatibilidad)
CREATE OR REPLACE VIEW public.usuarios AS
SELECT 
  usuario_id,
  auth_user_id,
  username,
  email,
  nombre,
  apellido,
  rol,
  activo,
  fecha_creacion
FROM public.profiles;

-- Configuración de usuario
CREATE TABLE public.configuracion_usuario (
    config_id SERIAL PRIMARY KEY,
    usuario_id INTEGER,
    idioma VARCHAR(10) DEFAULT 'es',
    tema VARCHAR(20) DEFAULT 'light',
    notificaciones_email BOOLEAN DEFAULT true,
    fecha_actualizacion TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Preferencias de usuario
CREATE TABLE public.preferencias_usuario (
    pref_id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    tema_id INTEGER,
    paleta_id INTEGER,
    idioma_id INTEGER DEFAULT 1,
    notificaciones_email BOOLEAN DEFAULT true
);

-- Notificaciones
CREATE TABLE public.notificaciones (
    notificacion_id SERIAL PRIMARY KEY,
    usuario_id INTEGER,
    titulo VARCHAR(200) NOT NULL,
    mensaje TEXT NOT NULL,
    tipo VARCHAR(20) DEFAULT 'info',
    leida BOOLEAN DEFAULT false,
    fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    fecha_leida TIMESTAMP WITH TIME ZONE
);

-- Sesiones de usuario
CREATE TABLE public.sesiones_usuario (
    sesion_id SERIAL PRIMARY KEY,
    usuario_id INTEGER,
    token_sesion UUID DEFAULT gen_random_uuid(),
    fecha_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    fecha_fin TIMESTAMP WITH TIME ZONE,
    activa BOOLEAN DEFAULT true,
    ip_address INET,
    user_agent TEXT
);

-- Auditoría
CREATE TABLE public.auditoria (
    auditoria_id SERIAL PRIMARY KEY,
    usuario_id INTEGER,
    accion VARCHAR(50) NOT NULL,
    tabla_afectada VARCHAR(100) NOT NULL,
    registro_id INTEGER,
    valores_anteriores JSONB,
    valores_nuevos JSONB,
    fecha_accion TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ip_usuario INET,
    user_agent TEXT
);

-- =====================================================
-- TABLAS DE NEGOCIO PRINCIPAL
-- =====================================================

-- Tabla de clientes
CREATE TABLE public.cliente (
    cliente_id SERIAL PRIMARY KEY,
    cli_nombre TEXT NOT NULL,
    cli_cedula INTEGER NOT NULL,
    cli_telefono TEXT NOT NULL,
    cli_telefono2 TEXT,
    cli_fecha_registro TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de electrodomésticos
CREATE TABLE public.electrodomesticos (
    elec_id SERIAL PRIMARY KEY,
    cliente_id INTEGER,
    elec_nombre_obj TEXT NOT NULL,
    elec_falla TEXT,
    elec_ubicacion TEXT,
    modelo VARCHAR(100),
    numero_serie VARCHAR(100),
    año_fabricacion INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de reparaciones
CREATE TABLE public.reparacion (
    rep_id SERIAL PRIMARY KEY,
    cliente_id INTEGER,
    elec_id INTEGER,
    rep_falla_ec TEXT NOT NULL,
    rep_fecha_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    rep_fecha_fin TIMESTAMP WITH TIME ZONE
);

-- Tabla de estados de reparación
CREATE TABLE public.reparacion_estado (
    rep_id INTEGER NOT NULL,
    est_rep_id INTEGER NOT NULL,
    fecha_cambio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (rep_id, est_rep_id)
);

-- Tabla de detalles de reparación
CREATE TABLE public.reparacion_detalle (
    detalle_id SERIAL PRIMARY KEY,
    rep_id INTEGER NOT NULL,
    tic_id INTEGER NOT NULL,
    elec_id INTEGER,
    tipo_reparacion_id INTEGER NOT NULL,
    falla_reparada TEXT NOT NULL,
    producto_usado_id INTEGER,
    cantidad_usada INTEGER DEFAULT 0,
    costo_reparacion NUMERIC(10,2) DEFAULT 0.00,
    fecha_reparacion TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    notas_tecnico TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de tickets
CREATE TABLE public.ticket (
    tic_id SERIAL PRIMARY KEY,
    cliente_id INTEGER,
    elec_id INTEGER,
    rep_id INTEGER,
    tic_note TEXT,
    tic_fecha TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TABLAS DE INVENTARIO
-- =====================================================

-- Categorías de inventario
CREATE TABLE public.categorias_inventario (
    categoria_id SERIAL PRIMARY KEY,
    categoria_nombre VARCHAR(100) NOT NULL,
    categoria_descripcion TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Productos de inventario
CREATE TABLE public.productos_inventario (
    producto_id SERIAL PRIMARY KEY,
    categoria_id INTEGER,
    producto_nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    precio NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    stock_actual INTEGER NOT NULL DEFAULT 0,
    stock_minimo INTEGER NOT NULL DEFAULT 0,
    ubicacion VARCHAR(100),
    codigo_producto VARCHAR(100) UNIQUE,
    fecha_vencimiento DATE,
    lote VARCHAR(50),
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- RELACIONES Y LLAVES FORÁNEAS
-- =====================================================

-- Electrodomésticos
ALTER TABLE public.electrodomesticos 
ADD CONSTRAINT fk_electrodomesticos_cliente 
FOREIGN KEY (cliente_id) REFERENCES public.cliente(cliente_id);

-- Reparaciones
ALTER TABLE public.reparacion 
ADD CONSTRAINT fk_reparacion_cliente 
FOREIGN KEY (cliente_id) REFERENCES public.cliente(cliente_id);

ALTER TABLE public.reparacion 
ADD CONSTRAINT fk_reparacion_electrodomestico 
FOREIGN KEY (elec_id) REFERENCES public.electrodomesticos(elec_id);

-- Estados de reparación
ALTER TABLE public.reparacion_estado 
ADD CONSTRAINT fk_reparacion_estado_reparacion 
FOREIGN KEY (rep_id) REFERENCES public.reparacion(rep_id);

ALTER TABLE public.reparacion_estado 
ADD CONSTRAINT fk_reparacion_estado_estado 
FOREIGN KEY (est_rep_id) REFERENCES public.estado_rep(est_rep_id);

-- Detalles de reparación
ALTER TABLE public.reparacion_detalle 
ADD CONSTRAINT fk_reparacion_detalle_reparacion 
FOREIGN KEY (rep_id) REFERENCES public.reparacion(rep_id);

ALTER TABLE public.reparacion_detalle 
ADD CONSTRAINT fk_reparacion_detalle_ticket 
FOREIGN KEY (tic_id) REFERENCES public.ticket(tic_id);

ALTER TABLE public.reparacion_detalle 
ADD CONSTRAINT fk_reparacion_detalle_electrodomestico 
FOREIGN KEY (elec_id) REFERENCES public.electrodomesticos(elec_id);

ALTER TABLE public.reparacion_detalle 
ADD CONSTRAINT fk_reparacion_detalle_tipo 
FOREIGN KEY (tipo_reparacion_id) REFERENCES public.tipo_reparacion(tipo_id);

ALTER TABLE public.reparacion_detalle 
ADD CONSTRAINT fk_reparacion_detalle_producto 
FOREIGN KEY (producto_usado_id) REFERENCES public.productos_inventario(producto_id);

-- Tickets
ALTER TABLE public.ticket 
ADD CONSTRAINT fk_ticket_cliente 
FOREIGN KEY (cliente_id) REFERENCES public.cliente(cliente_id);

ALTER TABLE public.ticket 
ADD CONSTRAINT fk_ticket_electrodomestico 
FOREIGN KEY (elec_id) REFERENCES public.electrodomesticos(elec_id);

ALTER TABLE public.ticket 
ADD CONSTRAINT fk_ticket_reparacion 
FOREIGN KEY (rep_id) REFERENCES public.reparacion(rep_id);

-- Inventario
ALTER TABLE public.productos_inventario 
ADD CONSTRAINT fk_productos_categoria 
FOREIGN KEY (categoria_id) REFERENCES public.categorias_inventario(categoria_id);

-- Preferencias de usuario
ALTER TABLE public.preferencias_usuario 
ADD CONSTRAINT fk_preferencias_tema 
FOREIGN KEY (tema_id) REFERENCES public.temas(tema_id);

ALTER TABLE public.preferencias_usuario 
ADD CONSTRAINT fk_preferencias_paleta 
FOREIGN KEY (paleta_id) REFERENCES public.paletas(paleta_id);

ALTER TABLE public.preferencias_usuario 
ADD CONSTRAINT fk_preferencias_idioma 
FOREIGN KEY (idioma_id) REFERENCES public.idiomas(idioma_id);

-- =====================================================
-- FUNCIONES DE NEGOCIO
-- =====================================================

-- Función para manejar nuevos usuarios
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.profiles (
    id, 
    auth_user_id,
    username, 
    email, 
    nombre, 
    apellido, 
    rol
  ) VALUES (
    NEW.id,
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'nombre', 'Usuario'),
    COALESCE(NEW.raw_user_meta_data->>'apellido', 'Nuevo'),
    COALESCE(NEW.raw_user_meta_data->>'rol', 'recepcion')
  );
  
  RETURN NEW;
END;
$$;

-- Función para inicializar preferencias de usuario
CREATE OR REPLACE FUNCTION public.initialize_user_preferences()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  default_idioma_id INTEGER;
  default_tema_id INTEGER;
  default_paleta_id INTEGER;
BEGIN
  -- Obtener IDs por defecto
  SELECT idioma_id INTO default_idioma_id FROM public.idiomas WHERE idioma_codigo = 'es' LIMIT 1;
  SELECT tema_id INTO default_tema_id FROM public.temas WHERE tema_valor = 'light' LIMIT 1;
  SELECT paleta_id INTO default_paleta_id FROM public.paletas LIMIT 1;
  
  -- Crear preferencias por defecto
  INSERT INTO public.preferencias_usuario (
    usuario_id, 
    idioma_id, 
    tema_id, 
    paleta_id, 
    notificaciones_email
  ) VALUES (
    NEW.usuario_id,
    COALESCE(default_idioma_id, 1),
    COALESCE(default_tema_id, 1),
    COALESCE(default_paleta_id, 1),
    true
  );
  
  RETURN NEW;
END;
$$;

-- Función para actualizar inventario en reparaciones
CREATE OR REPLACE FUNCTION public.actualizar_inventario_reparacion()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  -- Solo actualizar inventario si es una reparación completada y se usó un producto
  IF NEW.tipo_reparacion_id = 2 AND NEW.producto_usado_id IS NOT NULL AND NEW.cantidad_usada > 0 THEN
    UPDATE public.productos_inventario 
    SET stock_actual = stock_actual - NEW.cantidad_usada
    WHERE producto_id = NEW.producto_usado_id;
    
    -- Verificar que no quede stock negativo
    IF (SELECT stock_actual FROM public.productos_inventario WHERE producto_id = NEW.producto_usado_id) < 0 THEN
      RAISE EXCEPTION 'Stock insuficiente para el producto seleccionado';
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Función para actualizar estado de reparación
CREATE OR REPLACE FUNCTION public.actualizar_estado_reparacion()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    -- Si es una reparación completada (tipo_reparacion_id = 2 significa reparación completa)
    IF NEW.tipo_reparacion_id = 2 THEN
        -- Actualizar a estado "Completado" (id = 3)
        INSERT INTO reparacion_estado (rep_id, est_rep_id)
        VALUES (NEW.rep_id, 3)
        ON CONFLICT (rep_id, est_rep_id) DO NOTHING;
        
        -- Actualizar fecha de finalización en la reparación
        UPDATE reparacion 
        SET rep_fecha_fin = NOW() 
        WHERE rep_id = NEW.rep_id;
        
    -- Si es un presupuesto (tipo_reparacion_id = 1)
    ELSIF NEW.tipo_reparacion_id = 1 THEN
        -- Actualizar a estado "Presupuesto" (id = 2)
        INSERT INTO reparacion_estado (rep_id, est_rep_id)
        VALUES (NEW.rep_id, 2)
        ON CONFLICT (rep_id, est_rep_id) DO NOTHING;
    END IF;
    
    RETURN NEW;
END;
$$;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger para crear perfil automáticamente
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger para inicializar preferencias cuando se crea un perfil
CREATE TRIGGER on_profile_created
  AFTER INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.initialize_user_preferences();

-- Triggers para actualizar timestamps
CREATE TRIGGER update_productos_timestamp 
  BEFORE UPDATE ON public.productos_inventario 
  FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

CREATE TRIGGER update_electrodomesticos_timestamp 
  BEFORE UPDATE ON public.electrodomesticos 
  FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

CREATE TRIGGER update_configuracion_sistema_timestamp 
  BEFORE UPDATE ON public.configuracion_sistema 
  FOR EACH ROW EXECUTE FUNCTION public.update_configuracion_timestamp();

-- Triggers para reparaciones
CREATE TRIGGER actualizar_inventario_trigger
  AFTER INSERT ON public.reparacion_detalle
  FOR EACH ROW EXECUTE FUNCTION public.actualizar_inventario_reparacion();

CREATE TRIGGER actualizar_estado_trigger
  AFTER INSERT ON public.reparacion_detalle
  FOR EACH ROW EXECUTE FUNCTION public.actualizar_estado_reparacion();

-- =====================================================
-- VISTAS
-- =====================================================

-- Vista de reparaciones completas
CREATE OR REPLACE VIEW public.vista_reparaciones_completas AS
SELECT 
    r.rep_id,
    r.rep_falla_ec,
    r.rep_fecha_inicio,
    r.rep_fecha_fin,
    c.cli_nombre,
    c.cli_cedula,
    c.cli_telefono,
    e.elec_nombre_obj,
    e.modelo,
    e.numero_serie,
    er.est_rep_estado as estado_actual,
    re.fecha_cambio as fecha_ultimo_estado
FROM public.reparacion r
LEFT JOIN public.cliente c ON r.cliente_id = c.cliente_id
LEFT JOIN public.electrodomesticos e ON r.elec_id = e.elec_id
LEFT JOIN LATERAL (
    SELECT re.est_rep_id, re.fecha_cambio
    FROM public.reparacion_estado re
    WHERE re.rep_id = r.rep_id
    ORDER BY re.fecha_cambio DESC
    LIMIT 1
) re ON true
LEFT JOIN public.estado_rep er ON re.est_rep_id = er.est_rep_id;

-- Vista de stock bajo
CREATE OR REPLACE VIEW public.vista_stock_bajo AS
SELECT 
    p.producto_id,
    p.producto_nombre,
    p.stock_actual,
    p.stock_minimo,
    c.categoria_nombre,
    p.descripcion
FROM public.productos_inventario p
LEFT JOIN public.categorias_inventario c ON p.categoria_id = c.categoria_id
WHERE p.stock_actual <= p.stock_minimo
AND p.activo = true;

-- =====================================================
-- ÍNDICES
-- =====================================================

-- Índices para optimizar consultas
CREATE INDEX IF NOT EXISTS idx_profiles_auth_uid ON public.profiles(id);
CREATE INDEX IF NOT EXISTS idx_profiles_usuario_id ON public.profiles(usuario_id);
CREATE INDEX IF NOT EXISTS idx_profiles_rol ON public.profiles(rol);
CREATE INDEX IF NOT EXISTS idx_profiles_activo ON public.profiles(activo);

CREATE INDEX IF NOT EXISTS idx_configuracion_usuario_usuario_id ON public.configuracion_usuario(usuario_id);
CREATE INDEX IF NOT EXISTS idx_preferencias_usuario_usuario_id ON public.preferencias_usuario(usuario_id);
CREATE INDEX IF NOT EXISTS idx_notificaciones_usuario_id ON public.notificaciones(usuario_id);
CREATE INDEX IF NOT EXISTS idx_sesiones_usuario_usuario_id ON public.sesiones_usuario(usuario_id);

CREATE INDEX IF NOT EXISTS idx_cliente_cedula ON public.cliente(cli_cedula);
CREATE INDEX IF NOT EXISTS idx_cliente_telefono ON public.cliente(cli_telefono);

CREATE INDEX IF NOT EXISTS idx_reparacion_cliente ON public.reparacion(cliente_id);
CREATE INDEX IF NOT EXISTS idx_reparacion_electrodomestico ON public.reparacion(elec_id);
CREATE INDEX IF NOT EXISTS idx_reparacion_estado ON public.reparacion_estado(rep_id, est_rep_id);
CREATE INDEX IF NOT EXISTS idx_reparacion_fecha ON public.reparacion(rep_fecha_inicio);

CREATE INDEX IF NOT EXISTS idx_ticket_cliente ON public.ticket(cliente_id);
CREATE INDEX IF NOT EXISTS idx_ticket_fecha ON public.ticket(tic_fecha);

CREATE INDEX IF NOT EXISTS idx_productos_stock ON public.productos_inventario(stock_actual, stock_minimo);
CREATE INDEX IF NOT EXISTS idx_productos_categoria ON public.productos_inventario(categoria_id);

-- =====================================================
-- HABILITAR ROW LEVEL SECURITY
-- =====================================================

-- Habilitar RLS en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuracion_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.preferencias_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notificaciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sesiones_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auditoria ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cliente ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.electrodomesticos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reparacion ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reparacion_detalle ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ticket ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.productos_inventario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categorias_inventario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuracion_sistema ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.estado_rep ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reparacion_estado ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.temas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paletas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.idiomas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tipo_reparacion ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- POLÍTICAS RLS
-- =====================================================

-- Políticas para profiles
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT TO authenticated USING ((auth.uid() = id) OR is_user_admin());

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE TO authenticated USING ((auth.uid() = id) OR is_user_admin());

CREATE POLICY "profiles_insert_admin" ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "profiles_delete_admin" ON public.profiles
  FOR DELETE TO authenticated USING (is_user_admin());

-- Políticas para configuración de usuario
CREATE POLICY "config_usuario_select" ON public.configuracion_usuario
  FOR SELECT TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "config_usuario_insert" ON public.configuracion_usuario
  FOR INSERT TO authenticated WITH CHECK (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "config_usuario_update" ON public.configuracion_usuario
  FOR UPDATE TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "config_usuario_delete" ON public.configuracion_usuario
  FOR DELETE TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()) OR is_user_admin());

-- Políticas para preferencias de usuario
CREATE POLICY "preferencias_select" ON public.preferencias_usuario
  FOR SELECT TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "preferencias_insert" ON public.preferencias_usuario
  FOR INSERT TO authenticated WITH CHECK (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "preferencias_update" ON public.preferencias_usuario
  FOR UPDATE TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "preferencias_delete" ON public.preferencias_usuario
  FOR DELETE TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()) OR is_user_admin());

-- Políticas para notificaciones
CREATE POLICY "notificaciones_select" ON public.notificaciones
  FOR SELECT TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()) OR is_user_admin());

CREATE POLICY "notificaciones_insert_admin" ON public.notificaciones
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "notificaciones_update_own" ON public.notificaciones
  FOR UPDATE TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "notificaciones_delete_admin" ON public.notificaciones
  FOR DELETE TO authenticated USING (is_user_admin());

-- Políticas para sesiones de usuario
CREATE POLICY "sesiones_select_own" ON public.sesiones_usuario
  FOR SELECT TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()) OR is_user_admin());

CREATE POLICY "sesiones_insert_own" ON public.sesiones_usuario
  FOR INSERT TO authenticated WITH CHECK (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "sesiones_update_own" ON public.sesiones_usuario
  FOR UPDATE TO authenticated USING (usuario_id = (SELECT usuario_id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "sesiones_delete_admin" ON public.sesiones_usuario
  FOR DELETE TO authenticated USING (is_user_admin());

-- Políticas para auditoría
CREATE POLICY "auditoria_admin_only" ON public.auditoria
  FOR SELECT TO authenticated USING (is_user_admin());

CREATE POLICY "auditoria_insert_system" ON public.auditoria
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "auditoria_update_admin" ON public.auditoria
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "auditoria_delete_admin" ON public.auditoria
  FOR DELETE TO authenticated USING (is_user_admin());

-- Políticas para tablas de negocio (acceso general autenticado)
CREATE POLICY "cliente_select" ON public.cliente
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "cliente_insert" ON public.cliente
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "cliente_update" ON public.cliente
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "cliente_delete_admin" ON public.cliente
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "electrodomesticos_select" ON public.electrodomesticos
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "electrodomesticos_insert" ON public.electrodomesticos
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "electrodomesticos_update" ON public.electrodomesticos
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "electrodomesticos_delete_admin" ON public.electrodomesticos
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "reparacion_select" ON public.reparacion
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "reparacion_insert" ON public.reparacion
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "reparacion_update" ON public.reparacion
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "reparacion_delete_admin" ON public.reparacion
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "reparacion_detalle_select_tech" ON public.reparacion_detalle
  FOR SELECT TO authenticated USING (is_user_tecnico());

CREATE POLICY "reparacion_detalle_insert_tech" ON public.reparacion_detalle
  FOR INSERT TO authenticated WITH CHECK (is_user_tecnico());

CREATE POLICY "reparacion_detalle_update_tech" ON public.reparacion_detalle
  FOR UPDATE TO authenticated USING (is_user_tecnico());

CREATE POLICY "reparacion_detalle_delete_admin" ON public.reparacion_detalle
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "ticket_select" ON public.ticket
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "ticket_insert" ON public.ticket
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "ticket_update" ON public.ticket
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "ticket_delete_admin" ON public.ticket
  FOR DELETE TO authenticated USING (is_user_admin());

-- Políticas para inventario
CREATE POLICY "inventario_select" ON public.productos_inventario
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "inventario_insert_admin" ON public.productos_inventario
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "inventario_update_tech" ON public.productos_inventario
  FOR UPDATE TO authenticated USING (is_user_tecnico());

CREATE POLICY "inventario_delete_admin" ON public.productos_inventario
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "categorias_select" ON public.categorias_inventario
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "categorias_insert_admin" ON public.categorias_inventario
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "categorias_update_admin" ON public.categorias_inventario
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "categorias_delete_admin" ON public.categorias_inventario
  FOR DELETE TO authenticated USING (is_user_admin());

-- Políticas para tablas de configuración (lectura general, modificación admin)
CREATE POLICY "config_sistema_select" ON public.configuracion_sistema
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "config_sistema_insert_admin" ON public.configuracion_sistema
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "config_sistema_update_admin" ON public.configuracion_sistema
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "config_sistema_delete_admin" ON public.configuracion_sistema
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "estados_select" ON public.estado_rep
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "estados_insert_admin" ON public.estado_rep
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "estados_update_admin" ON public.estado_rep
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "estados_delete_admin" ON public.estado_rep
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "reparacion_estado_select" ON public.reparacion_estado
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "reparacion_estado_insert_tech" ON public.reparacion_estado
  FOR INSERT TO authenticated WITH CHECK (is_user_tecnico());

CREATE POLICY "reparacion_estado_update_tech" ON public.reparacion_estado
  FOR UPDATE TO authenticated USING (is_user_tecnico());

CREATE POLICY "reparacion_estado_delete_admin" ON public.reparacion_estado
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "temas_select" ON public.temas
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "temas_insert_admin" ON public.temas
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "temas_update_admin" ON public.temas
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "temas_delete_admin" ON public.temas
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "paletas_select" ON public.paletas
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "paletas_insert_admin" ON public.paletas
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "paletas_update_admin" ON public.paletas
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "paletas_delete_admin" ON public.paletas
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "idiomas_select" ON public.idiomas
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "idiomas_insert_admin" ON public.idiomas
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "idiomas_update_admin" ON public.idiomas
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "idiomas_delete_admin" ON public.idiomas
  FOR DELETE TO authenticated USING (is_user_admin());

CREATE POLICY "tipo_reparacion_select" ON public.tipo_reparacion
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "tipo_reparacion_insert_admin" ON public.tipo_reparacion
  FOR INSERT TO authenticated WITH CHECK (is_user_admin());

CREATE POLICY "tipo_reparacion_update_admin" ON public.tipo_reparacion
  FOR UPDATE TO authenticated USING (is_user_admin());

CREATE POLICY "tipo_reparacion_delete_admin" ON public.tipo_reparacion
  FOR DELETE TO authenticated USING (is_user_admin());

-- =====================================================
-- DATOS INICIALES (Solo datos esenciales)
-- =====================================================

-- Insertar idiomas básicos
INSERT INTO public.idiomas (idioma_nombre, idioma_codigo) VALUES 
('Español', 'es'),
('English', 'en'),
('Português', 'pt'),
('Français', 'fr')
ON CONFLICT (idioma_codigo) DO NOTHING;

-- Insertar temas
INSERT INTO public.temas (tema_nombre, tema_valor) VALUES 
('Claro', 'light'),
('Oscuro', 'dark')
ON CONFLICT (tema_valor) DO NOTHING;

-- Insertar paletas de colores
INSERT INTO public.paletas (paleta_nombre, paleta_primario, paleta_secundario, paleta_acento) VALUES 
('Azul Corporativo', '#2563eb', '#1e40af', '#3b82f6'),
('Verde Esmeralda', '#059669', '#047857', '#10b981'),
('Púrpura Moderno', '#7c3aed', '#6d28d9', '#8b5cf6'),
('Naranja Vibrante', '#ea580c', '#c2410c', '#f97316')
ON CONFLICT (paleta_nombre) DO NOTHING;

-- Insertar estados de reparación
INSERT INTO public.estado_rep (est_rep_id, est_rep_estado) VALUES 
(1, 'Pendiente'),
(2, 'En Proceso'),
(3, 'Completado'),
(4, 'Entregado'),
(5, 'Cancelado')
ON CONFLICT (est_rep_id) DO NOTHING;

-- Insertar tipos de reparación
INSERT INTO public.tipo_reparacion (tipo_id, tipo_nombre, tipo_descripcion) VALUES 
(1, 'Diagnóstico', 'Evaluación inicial del problema'),
(2, 'Reparación Completa', 'Reparación completa del equipo'),
(3, 'Mantenimiento', 'Mantenimiento preventivo')
ON CONFLICT (tipo_id) DO NOTHING;

-- Insertar configuración del sistema
INSERT INTO public.configuracion_sistema (nombre_empresa, ruc, direccion, telefono, email)
VALUES ('Tecnoservicios J.A.', '12345678901', 'Dirección de la empresa', '555-0123', 'admin@tecnoservicios.com')
ON CONFLICT (config_id) DO NOTHING;

-- Crear usuario admin predeterminado
DO $$
DECLARE
    admin_uuid UUID := '00000000-0000-0000-0000-000000000001';
BEGIN
    -- Insertar perfil de admin si no existe
    INSERT INTO public.profiles (
        id, 
        usuario_id,
        auth_user_id,
        username, 
        email, 
        nombre, 
        apellido, 
        rol,
        activo
    ) VALUES (
        admin_uuid,
        1,
        admin_uuid,
        'admin_ja',
        'admin@tecnoservicios.com',
        'Juan',
        'Administrador',
        'admin',
        true
    ) ON CONFLICT (id) DO UPDATE SET
        rol = 'admin',
        activo = true,
        nombre = 'Juan',
        apellido = 'Administrador';

    -- Crear configuración para el admin
    INSERT INTO public.configuracion_usuario (
        usuario_id,
        idioma,
        tema,
        notificaciones_email
    ) VALUES (
        1,
        'es',
        'light',
        true
    ) ON CONFLICT (usuario_id) DO NOTHING;

    -- Crear preferencias para el admin
    INSERT INTO public.preferencias_usuario (
        usuario_id,
        tema_id,
        paleta_id,
        idioma_id,
        notificaciones_email
    ) VALUES (
        1,
        1,
        1,
        1,
        true
    ) ON CONFLICT (usuario_id) DO NOTHING;

END $$;

-- =====================================================
-- PERMISOS FINALES
-- =====================================================

-- Otorgar permisos necesarios
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT USAGE ON SCHEMA public TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

-- =====================================================
-- OPTIMIZACIÓN Y LIMPIEZA FINAL
-- =====================================================

-- Optimización final
VACUUM ANALYZE;

-- Mensaje de confirmación
DO $$
BEGIN
    RAISE NOTICE 'Export de base de datos completado exitosamente';
    RAISE NOTICE 'Incluye: tablas, funciones, triggers, políticas RLS, índices, vistas y datos iniciales';
    RAISE NOTICE 'Sistema: Tecnoservicios J.A. - Gestión de Reparaciones';
    RAISE NOTICE 'Solo se mantuvieron datos esenciales y usuario admin predeterminado';
END $$;
