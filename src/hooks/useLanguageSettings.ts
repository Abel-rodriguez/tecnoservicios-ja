
import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useI18n } from '@/contexts/I18nContext';
import { SupportedLanguage } from '@/types/i18n';

interface Idioma {
  idioma_id: number;
  idioma_nombre: string;
  idioma_codigo: string;
}

export function useLanguageSettings() {
  const { toast } = useToast();
  const { userProfile } = useAuth();
  const i18nContext = useI18n();
  const queryClient = useQueryClient();
  const [idiomaSeleccionado, setIdiomaSeleccionado] = useState<number | null>(null);

  // Fetch idiomas disponibles
  const { data: idiomas = [] } = useQuery({
    queryKey: ['idiomas'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('idiomas')
        .select('*')
        .order('idioma_nombre');
      
      if (error) throw error;
      return data as Idioma[];
    }
  });

  // Fetch preferencias del usuario
  const { data: preferencias } = useQuery({
    queryKey: ['user-preferences', userProfile?.usuario_id],
    queryFn: async () => {
      if (!userProfile?.usuario_id) return null;
      
      const { data, error } = await supabase
        .from('preferencias_usuario')
        .select(`
          *,
          idiomas (idioma_nombre, idioma_codigo)
        `)
        .eq('usuario_id', userProfile.usuario_id)
        .maybeSingle();
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching preferences:', error);
        throw error;
      }
      
      return data;
    },
    enabled: !!userProfile?.usuario_id
  });

  // Actualizar idioma seleccionado cuando se cargan las preferencias
  useEffect(() => {
    if (preferencias?.idioma_id) {
      setIdiomaSeleccionado(preferencias.idioma_id);
    } else if (idiomas.length > 0) {
      // Español por defecto
      const spanish = idiomas.find(i => i.idioma_codigo === 'es');
      if (spanish) {
        setIdiomaSeleccionado(spanish.idioma_id);
      }
    }
  }, [preferencias, idiomas]);

  // Mutation para guardar configuración de idioma
  const saveLanguageSettingsMutation = useMutation({
    mutationFn: async () => {
      if (!userProfile?.usuario_id || !idiomaSeleccionado) {
        throw new Error('Debes seleccionar un idioma');
      }

      // Obtener el código del idioma seleccionado
      const { data: idiomaData } = await supabase
        .from('idiomas')
        .select('idioma_codigo')
        .eq('idioma_id', idiomaSeleccionado)
        .single();

      if (preferencias) {
        // Actualizar preferencias existentes
        const { error } = await supabase
          .from('preferencias_usuario')
          .update({ idioma_id: idiomaSeleccionado })
          .eq('usuario_id', userProfile.usuario_id);
        
        if (error) throw error;
      } else {
        // Crear nuevas preferencias
        const { error } = await supabase
          .from('preferencias_usuario')
          .insert({
            usuario_id: userProfile.usuario_id,
            idioma_id: idiomaSeleccionado,
            tema_id: 1, // Claro por defecto
            paleta_id: 1, // Primera paleta por defecto
            notificaciones_email: true
          });
        
        if (error) throw error;
      }

      return idiomaData;
    },
    onSuccess: (idiomaData) => {
      // Invalidar queries relacionadas con preferencias de usuario
      queryClient.invalidateQueries({ queryKey: ['user-preferences'] });
      
      // Aplicar el cambio de idioma inmediatamente
      if (idiomaData?.idioma_codigo) {
        const newLang = idiomaData.idioma_codigo as SupportedLanguage;
        if (newLang === 'es' || newLang === 'en' || newLang === 'fr' || newLang === 'pt') {
          i18nContext.setLanguage(newLang);
          
          // Forzar re-render invalidando todas las queries
          queryClient.invalidateQueries();
        }
      }
      
      toast({
        title: i18nContext.t.common.success,
        description: i18nContext.t.messages.success.languageUpdated,
      });
    },
    onError: (error: any) => {
      console.error('Error saving language settings:', error);
      toast({
        title: i18nContext.t.common.error,
        description: error.message || i18nContext.t.messages.error.saveFailed,
        variant: 'destructive',
      });
    }
  });

  const saveLanguageSettings = () => {
    saveLanguageSettingsMutation.mutate();
  };

  return {
    idiomas,
    idiomaSeleccionado,
    setIdiomaSeleccionado,
    saveLanguageSettings,
    isLoading: saveLanguageSettingsMutation.isPending
  };
}
