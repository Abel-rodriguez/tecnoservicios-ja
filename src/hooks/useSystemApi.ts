import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Hook para obtener configuración del sistema
export function useConfiguracionSistema() {
  return useQuery({
    queryKey: ['configuracion_sistema'],
    queryFn: async () => {
      console.log("Fetching configuración del sistema...");
      const { data, error } = await supabase
        .from('configuracion_sistema')
        .select('*')
        .single();
        
      if (error) {
        console.error("Error al obtener configuración del sistema:", error);
        toast.error(`Error al cargar configuración: ${error.message}`);
        throw error;
      }
      
      console.log("Configuración del sistema obtenida:", data);
      return data;
    }
  });
}

// Hook para actualizar configuración del sistema
export function useUpdateConfiguracionSistema() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Actualizando configuración del sistema:", data);
      
      const { data: updatedData, error } = await supabase
        .from('configuracion_sistema')
        .update(data)
        .eq('config_id', 1)
        .select();
      
      if (error) {
        console.error("Error al actualizar configuración:", error);
        toast.error(`Error al actualizar configuración: ${error.message}`);
        throw error;
      }
      
      console.log("Configuración actualizada:", updatedData);
      return updatedData[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion_sistema'] });
      toast.success("Configuración actualizada exitosamente");
    }
  });
}

// Hook para obtener usuarios del sistema
export function useUsuarios() {
  return useQuery({
    queryKey: ['usuarios'],
    queryFn: async () => {
      console.log("Fetching usuarios...");
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .order('fecha_creacion', { ascending: false });
        
      if (error) {
        console.error("Error al obtener usuarios:", error);
        toast.error(`Error al cargar usuarios: ${error.message}`);
        throw error;
      }
      
      console.log("Usuarios obtenidos:", data);
      return data;
    }
  });
}

// Hook para obtener notificaciones del usuario
export function useNotificaciones(usuarioId?: number) {
  return useQuery({
    queryKey: ['notificaciones', usuarioId],
    queryFn: async () => {
      if (!usuarioId) return [];
      
      console.log("Fetching notificaciones para usuario:", usuarioId);
      const { data, error } = await supabase
        .from('notificaciones')
        .select('*')
        .eq('usuario_id', usuarioId)
        .order('fecha_creacion', { ascending: false });
        
      if (error) {
        console.error("Error al obtener notificaciones:", error);
        toast.error(`Error al cargar notificaciones: ${error.message}`);
        throw error;
      }
      
      console.log("Notificaciones obtenidas:", data);
      return data || [];
    },
    enabled: !!usuarioId
  });
}

// Hook para marcar notificación como leída
export function useMarkNotificacionLeida() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (notificacionId: number) => {
      console.log("Marcando notificación como leída:", notificacionId);
      
      const { data, error } = await supabase
        .from('notificaciones')
        .update({ 
          leida: true, 
          fecha_leida: new Date().toISOString() 
        })
        .eq('notificacion_id', notificacionId)
        .select();
      
      if (error) {
        console.error("Error al marcar notificación:", error);
        toast.error(`Error al marcar notificación: ${error.message}`);
        throw error;
      }
      
      console.log("Notificación marcada como leída:", data);
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notificaciones'] });
    }
  });
}

// Hook para obtener configuración de usuario
export function useConfiguracionUsuario(usuarioId?: number) {
  return useQuery({
    queryKey: ['configuracion_usuario', usuarioId],
    queryFn: async () => {
      if (!usuarioId) return null;
      
      console.log("Fetching configuración de usuario:", usuarioId);
      const { data, error } = await supabase
        .from('configuracion_usuario')
        .select('*')
        .eq('usuario_id', usuarioId)
        .single();
        
      if (error && error.code !== 'PGRST116') {
        console.error("Error al obtener configuración de usuario:", error);
        toast.error(`Error al cargar configuración: ${error.message}`);
        throw error;
      }
      
      console.log("Configuración de usuario obtenida:", data);
      return data;
    },
    enabled: !!usuarioId
  });
}

// Hook para actualizar configuración de usuario
export function useUpdateConfiguracionUsuario() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ usuarioId, data }: { usuarioId: number; data: any }) => {
      console.log("Actualizando configuración de usuario:", usuarioId, data);
      
      const { data: updatedData, error } = await supabase
        .from('configuracion_usuario')
        .upsert({ usuario_id: usuarioId, ...data })
        .select();
      
      if (error) {
        console.error("Error al actualizar configuración de usuario:", error);
        toast.error(`Error al actualizar configuración: ${error.message}`);
        throw error;
      }
      
      console.log("Configuración de usuario actualizada:", updatedData);
      return updatedData[0];
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['configuracion_usuario', variables.usuarioId] });
      toast.success("Configuración actualizada exitosamente");
    }
  });
}

// Hook para obtener idiomas disponibles
export function useIdiomas() {
  return useQuery({
    queryKey: ['idiomas'],
    queryFn: async () => {
      console.log("Fetching idiomas...");
      const { data, error } = await supabase
        .from('idiomas')
        .select('*')
        .order('idioma_nombre');
        
      if (error) {
        console.error("Error al obtener idiomas:", error);
        toast.error(`Error al cargar idiomas: ${error.message}`);
        throw error;
      }
      
      console.log("Idiomas obtenidos:", data);
      return data || [];
    }
  });
}

// Hook para crear auditoría
export function useCreateAuditoria() {
  return useMutation({
    mutationFn: async (data: any) => {
      console.log("Creando registro de auditoría:", data);
      
      const { data: newData, error } = await supabase
        .from('auditoria')
        .insert(data)
        .select();
      
      if (error) {
        console.error("Error al crear auditoría:", error);
        // No mostrar toast de error para auditoría
        throw error;
      }
      
      console.log("Auditoría creada:", newData);
      return newData[0];
    }
  });
}
