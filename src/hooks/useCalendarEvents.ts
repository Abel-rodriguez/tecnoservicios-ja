import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import { toast } from 'sonner';
import axios from 'axios';

interface CalendarEvent {
  evento_id: number;
  usuario_id: number;
  fecha: string;
  titulo: string;
  descripcion?: string;
  hora?: string;
  tipo: string;
}

interface Holiday {
  festivo_id?: number;
  pais_codigo: string;
  fecha: string;
  nombre: string;
  tipo: string;
  recurrente?: boolean;
  global?: boolean;
  counties?: string[] | null;
}

interface NagerHoliday {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
  fixed: boolean;
  global: boolean;
  counties: string[] | null;
  launchYear: number | null;
  types: string[];
}

export function useCalendarEvents(year: number, month: number) {
  const { userProfile } = useAuth();
  const queryClient = useQueryClient();

  // Obtener país del navegador con códigos ISO de 2 letras
  const getUserCountry = () => {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Mapeo de zonas horarias a códigos ISO de país (2 letras)
      const timezoneToCountry: Record<string, string> = {
        'America/Panama': 'PA',
        'America/Bogota': 'CO',
        'America/Mexico_City': 'MX',
        'America/Argentina/Buenos_Aires': 'AR',
        'America/Lima': 'PE',
        'America/Santiago': 'CL',
        'America/Caracas': 'VE',
        'America/Guayaquil': 'EC',
        'America/La_Paz': 'BO',
        'America/Asuncion': 'PY',
        'America/Montevideo': 'UY',
        'America/Sao_Paulo': 'BR',
        'America/Havana': 'CU',
        'America/Santo_Domingo': 'DO',
        'America/Tegucigalpa': 'HN',
        'America/Guatemala': 'GT',
        'America/El_Salvador': 'SV',
        'America/Managua': 'NI',
        'America/Costa_Rica': 'CR',
        'Europe/Madrid': 'ES',
        'America/New_York': 'US',
        'Europe/London': 'GB',
        'Europe/Paris': 'FR',
        'Europe/Berlin': 'DE',
        'Europe/Rome': 'IT',
        'Asia/Tokyo': 'JP',
        'Asia/Shanghai': 'CN',
      };
      
      return timezoneToCountry[timezone] || 'US'; // Default: US
    } catch {
      return 'US';
    }
  };

  const countryCode = getUserCountry();

  // Obtener días festivos de la API de Nager.Date (gratuita)
  const fetchHolidaysFromAPI = async (year: number, countryCode: string): Promise<Holiday[]> => {
    try {
      const response = await axios.get<NagerHoliday[]>(
        `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`
      );
      
      return response.data.map(holiday => ({
        pais_codigo: countryCode,
        fecha: holiday.date,
        nombre: holiday.localName || holiday.name,
        tipo: holiday.types.includes('Bank') ? 'bancario' : 'festivo',
        recurrente: holiday.fixed,
        global: holiday.global,
        counties: holiday.counties,
      }));
    } catch (error) {
      console.warn(`No se pudieron obtener festivos para ${countryCode}:`, error);
      return [];
    }
  };

  // Obtener eventos del mes
  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ['calendar-events', userProfile?.usuario_id, year, month],
    queryFn: async () => {
      if (!userProfile?.usuario_id) return [];

      const startDate = new Date(year, month, 1);
      const endDate = new Date(year, month + 1, 0);

      const { data, error } = await supabase
        .from('eventos_calendario')
        .select('*')
        .eq('usuario_id', userProfile.usuario_id)
        .gte('fecha', startDate.toISOString().split('T')[0])
        .lte('fecha', endDate.toISOString().split('T')[0])
        .order('fecha', { ascending: true });

      if (error) throw error;
      return data as CalendarEvent[];
    },
    enabled: !!userProfile?.usuario_id,
  });

  // Obtener días festivos del mes (combina API y base de datos)
  const { data: holidays = [], isLoading: holidaysLoading } = useQuery({
    queryKey: ['calendar-holidays', countryCode, year, month],
    queryFn: async () => {
      const startDate = new Date(year, month, 1);
      const endDate = new Date(year, month + 1, 0);

      // 1. Intentar obtener de la API de Nager.Date
      const apiHolidays = await fetchHolidaysFromAPI(year, countryCode);
      
      // Filtrar solo los del mes actual
      const monthHolidays = apiHolidays.filter(holiday => {
        const holidayDate = new Date(holiday.fecha);
        return holidayDate >= startDate && holidayDate <= endDate;
      });

      // 2. Obtener también de la base de datos local como fallback
      const { data: dbHolidays, error } = await supabase
        .from('dias_festivos')
        .select('*')
        .in('pais_codigo', [countryCode, '*'])
        .gte('fecha', startDate.toISOString().split('T')[0])
        .lte('fecha', endDate.toISOString().split('T')[0])
        .order('fecha', { ascending: true });

      if (error) {
        console.warn('Error fetching holidays from DB:', error);
      }

      // 3. Combinar ambas fuentes y eliminar duplicados
      const allHolidays = [...monthHolidays];
      
      if (dbHolidays) {
        dbHolidays.forEach(dbHoliday => {
          const exists = allHolidays.some(h => h.fecha === dbHoliday.fecha);
          if (!exists) {
            allHolidays.push(dbHoliday as Holiday);
          }
        });
      }

      // Ordenar por fecha
      return allHolidays.sort((a, b) => 
        new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
      );
    },
    staleTime: 1000 * 60 * 60 * 24, // Cache por 24 horas
    gcTime: 1000 * 60 * 60 * 24 * 7, // Mantener en cache 7 días
  });

  // Agregar evento
  const addEvent = useMutation({
    mutationFn: async (eventData: {
      fecha: string;
      titulo: string;
      descripcion?: string;
      hora?: string;
      tipo?: string;
    }) => {
      if (!userProfile?.usuario_id) {
        throw new Error('Usuario no autenticado');
      }

      const { data, error } = await supabase
        .from('eventos_calendario')
        .insert({
          usuario_id: userProfile.usuario_id,
          ...eventData,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast.success('Evento agregado correctamente');
    },
    onError: (error: any) => {
      console.error('Error adding event:', error);
      toast.error('Error al agregar evento');
    },
  });

  // Actualizar evento
  const updateEvent = useMutation({
    mutationFn: async ({
      evento_id,
      ...updates
    }: {
      evento_id: number;
      titulo?: string;
      descripcion?: string;
      hora?: string;
      tipo?: string;
    }) => {
      const { data, error } = await supabase
        .from('eventos_calendario')
        .update(updates)
        .eq('evento_id', evento_id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast.success('Evento actualizado');
    },
    onError: (error: any) => {
      console.error('Error updating event:', error);
      toast.error('Error al actualizar evento');
    },
  });

  // Eliminar evento
  const deleteEvent = useMutation({
    mutationFn: async (evento_id: number) => {
      const { error } = await supabase
        .from('eventos_calendario')
        .delete()
        .eq('evento_id', evento_id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast.success('Evento eliminado');
    },
    onError: (error: any) => {
      console.error('Error deleting event:', error);
      toast.error('Error al eliminar evento');
    },
  });

  return {
    events,
    holidays,
    isLoading: eventsLoading || holidaysLoading,
    addEvent: addEvent.mutate,
    updateEvent: updateEvent.mutate,
    deleteEvent: deleteEvent.mutate,
    isAddingEvent: addEvent.isPending,
    countryCode,
  };
}
