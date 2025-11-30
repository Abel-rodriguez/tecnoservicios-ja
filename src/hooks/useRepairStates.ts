import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface RepairState {
  est_rep_id: number;
  est_rep_estado: string;
}

export const useRepairStates = () => {
  return useQuery({
    queryKey: ['repair-states'],
    queryFn: async (): Promise<RepairState[]> => {
      const { data, error } = await supabase
        .from('estado_rep')
        .select('*')
        .order('est_rep_id');

      if (error) throw error;
      return data || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const getStateIcon = (stateName: string) => {
  const iconMap: Record<string, string> = {
    'Pendiente': 'Clock',
    'En Proceso': 'Clock',
    'Diagnóstico': 'Search',
    'En Diagnóstico': 'Search',
    'Esperando Repuestos': 'Package',
    'En Reparación': 'Wrench',
    'Reparado': 'CheckCircle',
    'Completado': 'CheckCircle',
    'Entregado': 'Truck',
    'Cancelado': 'XCircle',
    'Irreparable': 'XCircle',
    'Presupuesto Rechazado': 'XCircle',
    'Repuesto No Disponible': 'AlertTriangle',
  };
  return iconMap[stateName] || 'Clock';
};

export const getStateColor = (stateName: string) => {
  const colorMap: Record<string, string> = {
    'Pendiente': 'text-amber-600',
    'En Proceso': 'text-blue-600',
    'Diagnóstico': 'text-purple-600',
    'En Diagnóstico': 'text-purple-600',
    'Esperando Repuestos': 'text-orange-600',
    'En Reparación': 'text-blue-600',
    'Reparado': 'text-green-600',
    'Completado': 'text-green-600',
    'Entregado': 'text-emerald-600',
    'Cancelado': 'text-red-600',
    'Irreparable': 'text-red-600',
    'Presupuesto Rechazado': 'text-red-600',
    'Repuesto No Disponible': 'text-yellow-600',
  };
  return colorMap[stateName] || 'text-gray-600';
};

export const isFinalState = (stateName: string) => {
  const finalStates = ['Entregado', 'Cancelado', 'Irreparable', 'Presupuesto Rechazado'];
  return finalStates.includes(stateName);
};