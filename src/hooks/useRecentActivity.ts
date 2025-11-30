import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useI18n } from '@/contexts/I18nContext';

interface Activity {
  id: string;
  type: 'ticket' | 'repair' | 'delivery' | 'client';
  title: string;
  description: string;
  timestamp: Date;
  status?: 'pending' | 'completed' | 'in_progress';
}

export const useRecentActivity = () => {
  const { t } = useI18n();

  return useQuery({
    queryKey: ['recent-activity'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('auditoria')
        .select('*')
        .order('fecha_accion', { ascending: false })
        .limit(20);

      if (error) throw error;

      const activities: Activity[] = (data || []).map((audit) => {
        const type = getActivityType(audit.tabla_afectada);
        const title = getActivityTitle(audit.tabla_afectada, audit.accion, t);
        const description = getActivityDescription(audit, t);
        const status = getActivityStatus(audit.accion);

        return {
          id: audit.auditoria_id.toString(),
          type,
          title,
          description,
          timestamp: new Date(audit.fecha_accion || Date.now()),
          status,
        };
      });

      return activities;
    },
    staleTime: 1000 * 60, // 1 minute
    refetchInterval: 1000 * 60 * 2, // Refetch every 2 minutes
  });
};

const getActivityType = (tabla: string): Activity['type'] => {
  if (tabla === 'ticket') return 'ticket';
  if (tabla === 'reparacion_detalle' || tabla === 'reparacion') return 'repair';
  if (tabla === 'entregas') return 'delivery';
  if (tabla === 'cliente') return 'client';
  return 'ticket';
};

const getActivityTitle = (tabla: string, accion: string, t: any): string => {
  const actionMap: Record<string, Record<string, string>> = {
    ticket: {
      INSERT: t.dashboard.created || 'Nuevo ingreso registrado',
      UPDATE: t.dashboard.updated || 'Ingreso actualizado',
      DELETE: t.dashboard.deleted || 'Ingreso eliminado',
    },
    reparacion_detalle: {
      INSERT: t.dashboard.created || 'Reparación completada',
      UPDATE: t.dashboard.updated || 'Reparación actualizada',
      DELETE: t.dashboard.deleted || 'Reparación eliminada',
    },
    reparacion: {
      INSERT: t.dashboard.created || 'Reparación iniciada',
      UPDATE: t.dashboard.updated || 'Reparación en progreso',
      DELETE: t.dashboard.deleted || 'Reparación eliminada',
    },
    entregas: {
      INSERT: t.dashboard.created || 'Equipo entregado',
      UPDATE: t.dashboard.updated || 'Entrega modificada',
      DELETE: t.dashboard.deleted || 'Entrega cancelada',
    },
    cliente: {
      INSERT: t.dashboard.created || 'Nuevo cliente registrado',
      UPDATE: t.dashboard.updated || 'Datos de cliente actualizados',
      DELETE: t.dashboard.deleted || 'Cliente eliminado',
    },
  };

  return actionMap[tabla]?.[accion] || `${accion} en ${tabla}`;
};

const getActivityDescription = (audit: any, t: any): string => {
  try {
    const valores = audit.valores_nuevos || audit.valores_anteriores;
    
    if (audit.tabla_afectada === 'ticket' && valores) {
      const ticketId = valores.tic_id || audit.registro_id;
      return `Orden de trabajo #${ticketId}`;
    }
    
    if (audit.tabla_afectada === 'reparacion_detalle' && valores) {
      const falla = valores.falla_reparada || '';
      return falla ? falla.substring(0, 50) : `Trabajo realizado`;
    }
    
    if (audit.tabla_afectada === 'entregas' && valores) {
      const recibido = valores.recibido_por || '';
      return recibido ? `Recibido por ${recibido}` : `Entrega completada`;
    }
    
    if (audit.tabla_afectada === 'cliente' && valores) {
      const nombre = valores.cli_nombre || '';
      return nombre ? nombre : `Cliente registrado`;
    }
    
    return `Actividad del sistema`;
  } catch (error) {
    return `Actividad del sistema`;
  }
};

const getActivityStatus = (accion: string): Activity['status'] => {
  if (accion === 'INSERT') return 'pending';
  if (accion === 'UPDATE') return 'in_progress';
  if (accion === 'DELETE') return 'completed';
  return 'pending';
};
