export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      abonos_entrega: {
        Row: {
          abono_id: number
          creado_por: string | null
          created_at: string | null
          entrega_id: number
          fecha_abono: string
          monto_abonado: number
          notas: string | null
        }
        Insert: {
          abono_id?: number
          creado_por?: string | null
          created_at?: string | null
          entrega_id: number
          fecha_abono?: string
          monto_abonado?: number
          notas?: string | null
        }
        Update: {
          abono_id?: number
          creado_por?: string | null
          created_at?: string | null
          entrega_id?: number
          fecha_abono?: string
          monto_abonado?: number
          notas?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "abonos_entrega_entrega_id_fkey"
            columns: ["entrega_id"]
            isOneToOne: false
            referencedRelation: "entregas"
            referencedColumns: ["entrega_id"]
          },
        ]
      }
      auditoria: {
        Row: {
          accion: string
          auditoria_id: number
          fecha_accion: string | null
          ip_usuario: unknown
          registro_id: number | null
          tabla_afectada: string
          user_agent: string | null
          usuario_id: number | null
          valores_anteriores: Json | null
          valores_nuevos: Json | null
        }
        Insert: {
          accion: string
          auditoria_id?: number
          fecha_accion?: string | null
          ip_usuario?: unknown
          registro_id?: number | null
          tabla_afectada: string
          user_agent?: string | null
          usuario_id?: number | null
          valores_anteriores?: Json | null
          valores_nuevos?: Json | null
        }
        Update: {
          accion?: string
          auditoria_id?: number
          fecha_accion?: string | null
          ip_usuario?: unknown
          registro_id?: number | null
          tabla_afectada?: string
          user_agent?: string | null
          usuario_id?: number | null
          valores_anteriores?: Json | null
          valores_nuevos?: Json | null
        }
        Relationships: []
      }
      categorias_inventario: {
        Row: {
          categoria_descripcion: string | null
          categoria_id: number
          categoria_nombre: string
          created_at: string | null
        }
        Insert: {
          categoria_descripcion?: string | null
          categoria_id?: number
          categoria_nombre: string
          created_at?: string | null
        }
        Update: {
          categoria_descripcion?: string | null
          categoria_id?: number
          categoria_nombre?: string
          created_at?: string | null
        }
        Relationships: []
      }
      cliente: {
        Row: {
          cli_cedula: number
          cli_fecha_registro: string | null
          cli_nombre: string
          cli_telefono: string
          cli_telefono2: string | null
          cliente_id: number
          creado_por: string | null
          search_vector: unknown
        }
        Insert: {
          cli_cedula: number
          cli_fecha_registro?: string | null
          cli_nombre: string
          cli_telefono: string
          cli_telefono2?: string | null
          cliente_id?: number
          creado_por?: string | null
          search_vector?: unknown
        }
        Update: {
          cli_cedula?: number
          cli_fecha_registro?: string | null
          cli_nombre?: string
          cli_telefono?: string
          cli_telefono2?: string | null
          cliente_id?: number
          creado_por?: string | null
          search_vector?: unknown
        }
        Relationships: []
      }
      configuracion_sistema: {
        Row: {
          config_id: number
          direccion: string | null
          email: string | null
          logo_url: string | null
          nombre_empresa: string
          nombre_sistema: string | null
          ruc: string | null
          telefono: string | null
          ultima_actualizacion: string | null
          whatsapp_enabled: boolean | null
          whatsapp_phone_id: string | null
          whatsapp_token: string | null
        }
        Insert: {
          config_id?: number
          direccion?: string | null
          email?: string | null
          logo_url?: string | null
          nombre_empresa?: string
          nombre_sistema?: string | null
          ruc?: string | null
          telefono?: string | null
          ultima_actualizacion?: string | null
          whatsapp_enabled?: boolean | null
          whatsapp_phone_id?: string | null
          whatsapp_token?: string | null
        }
        Update: {
          config_id?: number
          direccion?: string | null
          email?: string | null
          logo_url?: string | null
          nombre_empresa?: string
          nombre_sistema?: string | null
          ruc?: string | null
          telefono?: string | null
          ultima_actualizacion?: string | null
          whatsapp_enabled?: boolean | null
          whatsapp_phone_id?: string | null
          whatsapp_token?: string | null
        }
        Relationships: []
      }
      configuracion_usuario: {
        Row: {
          config_id: number
          fecha_actualizacion: string | null
          idioma: string | null
          notificaciones_email: boolean | null
          tema: string | null
          usuario_id: number | null
        }
        Insert: {
          config_id?: number
          fecha_actualizacion?: string | null
          idioma?: string | null
          notificaciones_email?: boolean | null
          tema?: string | null
          usuario_id?: number | null
        }
        Update: {
          config_id?: number
          fecha_actualizacion?: string | null
          idioma?: string | null
          notificaciones_email?: boolean | null
          tema?: string | null
          usuario_id?: number | null
        }
        Relationships: []
      }
      dias_festivos: {
        Row: {
          created_at: string | null
          fecha: string
          festivo_id: number
          nombre: string
          pais_codigo: string
          recurrente: boolean | null
          tipo: string | null
        }
        Insert: {
          created_at?: string | null
          fecha: string
          festivo_id?: number
          nombre: string
          pais_codigo: string
          recurrente?: boolean | null
          tipo?: string | null
        }
        Update: {
          created_at?: string | null
          fecha?: string
          festivo_id?: number
          nombre?: string
          pais_codigo?: string
          recurrente?: boolean | null
          tipo?: string | null
        }
        Relationships: []
      }
      electrodomesticos: {
        Row: {
          cliente_id: number | null
          creado_por: string | null
          created_at: string | null
          elec_falla: string | null
          elec_id: number
          elec_nombre_obj: string
          elec_ubicacion: string | null
          modelo: string | null
          search_vector: unknown
          updated_at: string | null
        }
        Insert: {
          cliente_id?: number | null
          creado_por?: string | null
          created_at?: string | null
          elec_falla?: string | null
          elec_id?: number
          elec_nombre_obj: string
          elec_ubicacion?: string | null
          modelo?: string | null
          search_vector?: unknown
          updated_at?: string | null
        }
        Update: {
          cliente_id?: number | null
          creado_por?: string | null
          created_at?: string | null
          elec_falla?: string | null
          elec_id?: number
          elec_nombre_obj?: string
          elec_ubicacion?: string | null
          modelo?: string | null
          search_vector?: unknown
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "electrodomesticos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "cliente"
            referencedColumns: ["cliente_id"]
          },
        ]
      }
      entregas: {
        Row: {
          created_at: string
          elec_id: number
          entrega_id: number
          entregado_por: string | null
          fecha_entrega: string
          fecha_vencimiento_garantia: string
          monto_pagado: number
          notas: string | null
          recibido_por: string | null
          search_vector: unknown
          ticket_id: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          elec_id: number
          entrega_id?: number
          entregado_por?: string | null
          fecha_entrega?: string
          fecha_vencimiento_garantia?: string
          monto_pagado?: number
          notas?: string | null
          recibido_por?: string | null
          search_vector?: unknown
          ticket_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          elec_id?: number
          entrega_id?: number
          entregado_por?: string | null
          fecha_entrega?: string
          fecha_vencimiento_garantia?: string
          monto_pagado?: number
          notas?: string | null
          recibido_por?: string | null
          search_vector?: unknown
          ticket_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_entregas_electrodomestico"
            columns: ["elec_id"]
            isOneToOne: false
            referencedRelation: "electrodomesticos"
            referencedColumns: ["elec_id"]
          },
          {
            foreignKeyName: "fk_entregas_ticket"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "ticket"
            referencedColumns: ["tic_id"]
          },
        ]
      }
      estado_rep: {
        Row: {
          est_rep_estado: string
          est_rep_id: number
        }
        Insert: {
          est_rep_estado: string
          est_rep_id?: number
        }
        Update: {
          est_rep_estado?: string
          est_rep_id?: number
        }
        Relationships: []
      }
      eventos_calendario: {
        Row: {
          created_at: string | null
          descripcion: string | null
          evento_id: number
          fecha: string
          hora: string | null
          tipo: string | null
          titulo: string
          updated_at: string | null
          usuario_id: number
        }
        Insert: {
          created_at?: string | null
          descripcion?: string | null
          evento_id?: number
          fecha: string
          hora?: string | null
          tipo?: string | null
          titulo: string
          updated_at?: string | null
          usuario_id: number
        }
        Update: {
          created_at?: string | null
          descripcion?: string | null
          evento_id?: number
          fecha?: string
          hora?: string | null
          tipo?: string | null
          titulo?: string
          updated_at?: string | null
          usuario_id?: number
        }
        Relationships: []
      }
      idiomas: {
        Row: {
          idioma_codigo: string
          idioma_id: number
          idioma_nombre: string
        }
        Insert: {
          idioma_codigo: string
          idioma_id?: number
          idioma_nombre: string
        }
        Update: {
          idioma_codigo?: string
          idioma_id?: number
          idioma_nombre?: string
        }
        Relationships: []
      }
      notificaciones: {
        Row: {
          fecha_creacion: string | null
          fecha_leida: string | null
          leida: boolean | null
          mensaje: string
          notificacion_id: number
          tipo: string | null
          titulo: string
          usuario_id: number | null
        }
        Insert: {
          fecha_creacion?: string | null
          fecha_leida?: string | null
          leida?: boolean | null
          mensaje: string
          notificacion_id?: number
          tipo?: string | null
          titulo: string
          usuario_id?: number | null
        }
        Update: {
          fecha_creacion?: string | null
          fecha_leida?: string | null
          leida?: boolean | null
          mensaje?: string
          notificacion_id?: number
          tipo?: string | null
          titulo?: string
          usuario_id?: number | null
        }
        Relationships: []
      }
      paletas: {
        Row: {
          paleta_acento: string
          paleta_id: number
          paleta_nombre: string
          paleta_primario: string
          paleta_secundario: string
        }
        Insert: {
          paleta_acento: string
          paleta_id?: number
          paleta_nombre: string
          paleta_primario: string
          paleta_secundario: string
        }
        Update: {
          paleta_acento?: string
          paleta_id?: number
          paleta_nombre?: string
          paleta_primario?: string
          paleta_secundario?: string
        }
        Relationships: []
      }
      preferencias_usuario: {
        Row: {
          idioma_id: number | null
          notificaciones_email: boolean | null
          paleta_id: number | null
          pref_id: number
          tema_id: number | null
          usuario_id: number
        }
        Insert: {
          idioma_id?: number | null
          notificaciones_email?: boolean | null
          paleta_id?: number | null
          pref_id?: number
          tema_id?: number | null
          usuario_id: number
        }
        Update: {
          idioma_id?: number | null
          notificaciones_email?: boolean | null
          paleta_id?: number | null
          pref_id?: number
          tema_id?: number | null
          usuario_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "preferencias_usuario_idioma_id_fkey"
            columns: ["idioma_id"]
            isOneToOne: false
            referencedRelation: "idiomas"
            referencedColumns: ["idioma_id"]
          },
          {
            foreignKeyName: "preferencias_usuario_paleta_id_fkey"
            columns: ["paleta_id"]
            isOneToOne: false
            referencedRelation: "paletas"
            referencedColumns: ["paleta_id"]
          },
          {
            foreignKeyName: "preferencias_usuario_tema_id_fkey"
            columns: ["tema_id"]
            isOneToOne: false
            referencedRelation: "temas"
            referencedColumns: ["tema_id"]
          },
        ]
      }
      productos_inventario: {
        Row: {
          activo: boolean | null
          categoria_id: number | null
          codigo_producto: string | null
          creado_por: string | null
          created_at: string | null
          descripcion: string | null
          fecha_vencimiento: string | null
          lote: string | null
          modificado_por: string | null
          precio: number
          producto_id: number
          producto_nombre: string
          search_vector: unknown
          stock_actual: number
          stock_minimo: number
          ubicacion: string | null
          updated_at: string | null
        }
        Insert: {
          activo?: boolean | null
          categoria_id?: number | null
          codigo_producto?: string | null
          creado_por?: string | null
          created_at?: string | null
          descripcion?: string | null
          fecha_vencimiento?: string | null
          lote?: string | null
          modificado_por?: string | null
          precio?: number
          producto_id?: number
          producto_nombre: string
          search_vector?: unknown
          stock_actual?: number
          stock_minimo?: number
          ubicacion?: string | null
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          categoria_id?: number | null
          codigo_producto?: string | null
          creado_por?: string | null
          created_at?: string | null
          descripcion?: string | null
          fecha_vencimiento?: string | null
          lote?: string | null
          modificado_por?: string | null
          precio?: number
          producto_id?: number
          producto_nombre?: string
          search_vector?: unknown
          stock_actual?: number
          stock_minimo?: number
          ubicacion?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "productos_inventario_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias_inventario"
            referencedColumns: ["categoria_id"]
          },
        ]
      }
      profiles: {
        Row: {
          activo: boolean | null
          apellido: string
          auth_user_id: string | null
          email: string
          fecha_creacion: string | null
          id: string
          nombre: string
          rol: string
          username: string
          usuario_id: number
        }
        Insert: {
          activo?: boolean | null
          apellido: string
          auth_user_id?: string | null
          email: string
          fecha_creacion?: string | null
          id: string
          nombre: string
          rol?: string
          username: string
          usuario_id?: number
        }
        Update: {
          activo?: boolean | null
          apellido?: string
          auth_user_id?: string | null
          email?: string
          fecha_creacion?: string | null
          id?: string
          nombre?: string
          rol?: string
          username?: string
          usuario_id?: number
        }
        Relationships: []
      }
      reparacion: {
        Row: {
          cliente_id: number | null
          elec_id: number | null
          rep_falla_ec: string
          rep_fecha_fin: string | null
          rep_fecha_inicio: string | null
          rep_id: number
        }
        Insert: {
          cliente_id?: number | null
          elec_id?: number | null
          rep_falla_ec: string
          rep_fecha_fin?: string | null
          rep_fecha_inicio?: string | null
          rep_id?: number
        }
        Update: {
          cliente_id?: number | null
          elec_id?: number | null
          rep_falla_ec?: string
          rep_fecha_fin?: string | null
          rep_fecha_inicio?: string | null
          rep_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "reparacion_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "cliente"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "reparacion_elec_id_fkey"
            columns: ["elec_id"]
            isOneToOne: false
            referencedRelation: "electrodomesticos"
            referencedColumns: ["elec_id"]
          },
        ]
      }
      reparacion_detalle: {
        Row: {
          cantidad_usada: number | null
          costo_reparacion: number
          creado_por: string | null
          created_at: string | null
          detalle_id: number
          elec_id: number | null
          falla_reparada: string
          fecha_reparacion: string | null
          notas_tecnico: string | null
          producto_usado_id: number | null
          rep_id: number
          search_vector: unknown
          tic_id: number
          tipo_reparacion_id: number
        }
        Insert: {
          cantidad_usada?: number | null
          costo_reparacion?: number
          creado_por?: string | null
          created_at?: string | null
          detalle_id?: never
          elec_id?: number | null
          falla_reparada: string
          fecha_reparacion?: string | null
          notas_tecnico?: string | null
          producto_usado_id?: number | null
          rep_id: number
          search_vector?: unknown
          tic_id: number
          tipo_reparacion_id: number
        }
        Update: {
          cantidad_usada?: number | null
          costo_reparacion?: number
          creado_por?: string | null
          created_at?: string | null
          detalle_id?: never
          elec_id?: number | null
          falla_reparada?: string
          fecha_reparacion?: string | null
          notas_tecnico?: string | null
          producto_usado_id?: number | null
          rep_id?: number
          search_vector?: unknown
          tic_id?: number
          tipo_reparacion_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "reparacion_detalle_elec_id_fkey"
            columns: ["elec_id"]
            isOneToOne: false
            referencedRelation: "electrodomesticos"
            referencedColumns: ["elec_id"]
          },
          {
            foreignKeyName: "reparacion_detalle_producto_usado_id_fkey"
            columns: ["producto_usado_id"]
            isOneToOne: false
            referencedRelation: "productos_inventario"
            referencedColumns: ["producto_id"]
          },
          {
            foreignKeyName: "reparacion_detalle_producto_usado_id_fkey"
            columns: ["producto_usado_id"]
            isOneToOne: false
            referencedRelation: "vista_stock_bajo"
            referencedColumns: ["producto_id"]
          },
          {
            foreignKeyName: "reparacion_detalle_rep_id_fkey"
            columns: ["rep_id"]
            isOneToOne: false
            referencedRelation: "reparacion"
            referencedColumns: ["rep_id"]
          },
          {
            foreignKeyName: "reparacion_detalle_rep_id_fkey"
            columns: ["rep_id"]
            isOneToOne: false
            referencedRelation: "vista_reparaciones_completas"
            referencedColumns: ["rep_id"]
          },
          {
            foreignKeyName: "reparacion_detalle_tic_id_fkey"
            columns: ["tic_id"]
            isOneToOne: false
            referencedRelation: "ticket"
            referencedColumns: ["tic_id"]
          },
          {
            foreignKeyName: "reparacion_detalle_tipo_reparacion_id_fkey"
            columns: ["tipo_reparacion_id"]
            isOneToOne: false
            referencedRelation: "tipo_reparacion"
            referencedColumns: ["tipo_id"]
          },
        ]
      }
      reparacion_estado: {
        Row: {
          est_rep_id: number
          fecha_cambio: string | null
          rep_id: number
        }
        Insert: {
          est_rep_id: number
          fecha_cambio?: string | null
          rep_id: number
        }
        Update: {
          est_rep_id?: number
          fecha_cambio?: string | null
          rep_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "reparacion_estado_est_rep_id_fkey"
            columns: ["est_rep_id"]
            isOneToOne: false
            referencedRelation: "estado_rep"
            referencedColumns: ["est_rep_id"]
          },
          {
            foreignKeyName: "reparacion_estado_rep_id_fkey"
            columns: ["rep_id"]
            isOneToOne: false
            referencedRelation: "reparacion"
            referencedColumns: ["rep_id"]
          },
          {
            foreignKeyName: "reparacion_estado_rep_id_fkey"
            columns: ["rep_id"]
            isOneToOne: false
            referencedRelation: "vista_reparaciones_completas"
            referencedColumns: ["rep_id"]
          },
        ]
      }
      sesiones_usuario: {
        Row: {
          activa: boolean | null
          fecha_fin: string | null
          fecha_inicio: string | null
          ip_address: unknown
          sesion_id: number
          token_sesion: string | null
          user_agent: string | null
          usuario_id: number | null
        }
        Insert: {
          activa?: boolean | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          ip_address?: unknown
          sesion_id?: number
          token_sesion?: string | null
          user_agent?: string | null
          usuario_id?: number | null
        }
        Update: {
          activa?: boolean | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          ip_address?: unknown
          sesion_id?: number
          token_sesion?: string | null
          user_agent?: string | null
          usuario_id?: number | null
        }
        Relationships: []
      }
      temas: {
        Row: {
          tema_id: number
          tema_nombre: string
          tema_valor: string
        }
        Insert: {
          tema_id?: number
          tema_nombre: string
          tema_valor: string
        }
        Update: {
          tema_id?: number
          tema_nombre?: string
          tema_valor?: string
        }
        Relationships: []
      }
      ticket: {
        Row: {
          cliente_id: number | null
          creado_por: string | null
          elec_id: number | null
          rep_id: number | null
          search_vector: unknown
          tic_fecha: string | null
          tic_id: number
          tic_note: string | null
        }
        Insert: {
          cliente_id?: number | null
          creado_por?: string | null
          elec_id?: number | null
          rep_id?: number | null
          search_vector?: unknown
          tic_fecha?: string | null
          tic_id?: number
          tic_note?: string | null
        }
        Update: {
          cliente_id?: number | null
          creado_por?: string | null
          elec_id?: number | null
          rep_id?: number | null
          search_vector?: unknown
          tic_fecha?: string | null
          tic_id?: number
          tic_note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "cliente"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "ticket_elec_id_fkey"
            columns: ["elec_id"]
            isOneToOne: false
            referencedRelation: "electrodomesticos"
            referencedColumns: ["elec_id"]
          },
          {
            foreignKeyName: "ticket_rep_id_fkey"
            columns: ["rep_id"]
            isOneToOne: false
            referencedRelation: "reparacion"
            referencedColumns: ["rep_id"]
          },
          {
            foreignKeyName: "ticket_rep_id_fkey"
            columns: ["rep_id"]
            isOneToOne: false
            referencedRelation: "vista_reparaciones_completas"
            referencedColumns: ["rep_id"]
          },
        ]
      }
      ticket_electrodomestico: {
        Row: {
          elec_id: number
          fecha_asociacion: string | null
          id: number
          ticket_id: number
        }
        Insert: {
          elec_id: number
          fecha_asociacion?: string | null
          id?: number
          ticket_id: number
        }
        Update: {
          elec_id?: number
          fecha_asociacion?: string | null
          id?: number
          ticket_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "ticket_electrodomestico_elec_id_fkey"
            columns: ["elec_id"]
            isOneToOne: false
            referencedRelation: "electrodomesticos"
            referencedColumns: ["elec_id"]
          },
          {
            foreignKeyName: "ticket_electrodomestico_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "ticket"
            referencedColumns: ["tic_id"]
          },
        ]
      }
      tipo_reparacion: {
        Row: {
          tipo_descripcion: string | null
          tipo_id: number
          tipo_nombre: string
        }
        Insert: {
          tipo_descripcion?: string | null
          tipo_id?: never
          tipo_nombre: string
        }
        Update: {
          tipo_descripcion?: string | null
          tipo_id?: never
          tipo_nombre?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      usuarios: {
        Row: {
          activo: boolean | null
          apellido: string | null
          auth_user_id: string | null
          email: string | null
          fecha_creacion: string | null
          nombre: string | null
          rol: string | null
          username: string | null
          usuario_id: number | null
        }
        Insert: {
          activo?: boolean | null
          apellido?: string | null
          auth_user_id?: string | null
          email?: string | null
          fecha_creacion?: string | null
          nombre?: string | null
          rol?: string | null
          username?: string | null
          usuario_id?: number | null
        }
        Update: {
          activo?: boolean | null
          apellido?: string | null
          auth_user_id?: string | null
          email?: string | null
          fecha_creacion?: string | null
          nombre?: string | null
          rol?: string | null
          username?: string | null
          usuario_id?: number | null
        }
        Relationships: []
      }
      vista_reparaciones_completas: {
        Row: {
          cli_cedula: number | null
          cli_nombre: string | null
          cli_telefono: string | null
          elec_nombre_obj: string | null
          elec_ubicacion: string | null
          estado_actual: string | null
          fecha_ultimo_estado: string | null
          modelo: string | null
          rep_falla_ec: string | null
          rep_fecha_fin: string | null
          rep_fecha_inicio: string | null
          rep_id: number | null
        }
        Relationships: []
      }
      vista_stock_bajo: {
        Row: {
          categoria_nombre: string | null
          descripcion: string | null
          producto_id: number | null
          producto_nombre: string | null
          stock_actual: number | null
          stock_minimo: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      check_electrodomestico_repair_exists: {
        Args: { p_elec_id: number; p_ticket_id?: number }
        Returns: boolean
      }
      check_ticket_electrodomestico_repair_exists: {
        Args: { p_elec_id: number; p_ticket_id: number }
        Returns: boolean
      }
      delete_cliente_cascade: {
        Args: { cliente_id_param: number }
        Returns: undefined
      }
      delete_electrodomestico_cascade: {
        Args: { elec_id_param: number }
        Returns: undefined
      }
      delete_ticket_cascade: {
        Args: { ticket_id_param: number }
        Returns: undefined
      }
      get_application_user: { Args: never; Returns: number }
      get_current_user_profile: {
        Args: never
        Returns: {
          activo: boolean | null
          apellido: string
          auth_user_id: string | null
          email: string
          fecha_creacion: string | null
          id: string
          nombre: string
          rol: string
          username: string
          usuario_id: number
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_current_user_role: { Args: never; Returns: string }
      get_current_usuario_id: { Args: never; Returns: number }
      get_user_role:
        | { Args: never; Returns: string }
        | {
            Args: { _user_id: string }
            Returns: Database["public"]["Enums"]["app_role"]
          }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: never; Returns: boolean }
      is_tecnico: { Args: never; Returns: boolean }
      is_user_admin: { Args: never; Returns: boolean }
      is_user_recepcion: { Args: never; Returns: boolean }
      is_user_tecnico: { Args: never; Returns: boolean }
      log_audit_entry: {
        Args: {
          p_accion: string
          p_registro_id: number
          p_tabla_afectada: string
          p_usuario_id: number
          p_valores_anteriores?: Json
          p_valores_nuevos?: Json
        }
        Returns: undefined
      }
      parse_search_query: { Args: { search_text: string }; Returns: unknown }
      reset_sequences: { Args: never; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "tecnico" | "recepcion" | "sin_rol"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "tecnico", "recepcion", "sin_rol"],
    },
  },
} as const
