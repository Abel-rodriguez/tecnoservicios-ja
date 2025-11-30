
// Database types for the application
export interface ClientData {
  cli_nombre: string;
  cli_cedula: number;
  cli_telefono: string;
  cli_telefono2?: string;
}

export interface Cliente {
  cliente_id: number;
  cli_nombre: string;
  cli_cedula: number;
  cli_telefono: string;
  cli_telefono2?: string;
  cli_fecha_registro: string;
  creado_por?: string;
  creador?: {
    nombre: string;
    apellido: string;
  };
}

export interface Tema {
  tema_id: number;
  tema_nombre: string;
  tema_valor: string;
}

export interface Paleta {
  paleta_id: number;
  paleta_nombre: string;
  paleta_primario: string;
  paleta_secundario: string;
  paleta_acento: string;
}

export interface PreferenciaUsuario {
  pref_id: number;
  usuario_id: number;
  tema_id?: number;
  paleta_id?: number;
  idioma_id?: number;
  notificaciones_email?: boolean;
}

// Simplified user interface (no more technician specialties)
export interface Usuario {
  usuario_id: number;
  auth_user_id?: string;
  username: string;
  email: string;
  nombre: string;
  apellido: string;
  rol: 'admin' | 'tecnico' | 'recepcion';
  activo: boolean;
  fecha_creacion: Date;
}

// Simplified product interface (no providers or units)
export interface ProductoInventario {
  producto_id: number;
  categoria_id?: number;
  producto_nombre: string;
  descripcion?: string;
  stock_actual: number;
  stock_minimo: number;
  precio: number;
  ubicacion?: string;
  activo: boolean;
  creado_por?: string;
  modificado_por?: string;
  created_at: Date;
  updated_at: Date;
}

// Simplified appliance interface (no brands or types)
export interface Electrodomestico {
  elec_id: number;
  cliente_id?: number;
  elec_nombre_obj: string;
  elec_falla?: string | null;
  elec_ubicacion?: string | null;
  modelo?: string | null;
  numero_serie?: string | null;
  año_fabricacion?: number | null;
  creado_por?: string;
  created_at?: Date;
  updated_at?: Date;
}
