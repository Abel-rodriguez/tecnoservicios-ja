
import { useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { supabase } from '@/integrations/supabase/client';

export function useLanguageInitializer() {
  const { userProfile } = useAuth();

  useEffect(() => {
    const initializeLanguage = async () => {
      // Cargar idioma desde localStorage primero
      const savedLanguage = localStorage.getItem('language');
      
      if (savedLanguage) {
        // Aplicar idioma guardado si existe
        document.documentElement.lang = savedLanguage;
      }

      // Si hay usuario logueado, cargar sus preferencias de idioma
      if (userProfile?.usuario_id) {
        try {
          // Primero obtener las preferencias del usuario
          const { data: prefData } = await supabase
            .from('preferencias_usuario')
            .select('idioma_id')
            .eq('usuario_id', userProfile.usuario_id)
            .maybeSingle();

          if (prefData?.idioma_id) {
            // Luego obtener los datos del idioma
            const { data: idiomaData } = await supabase
              .from('idiomas')
              .select('idioma_codigo, idioma_nombre')
              .eq('idioma_id', prefData.idioma_id)
              .maybeSingle();

            if (idiomaData) {
              // Aplicar idioma del usuario
              const languageCode = idiomaData.idioma_codigo;
              document.documentElement.lang = languageCode;
              localStorage.setItem('language', languageCode);
              
              console.log(`Idioma aplicado: ${idiomaData.idioma_nombre} (${languageCode})`);
            }
          }
        } catch (error) {
          console.error('Error loading user language preferences:', error);
        }
      }
    };

    initializeLanguage();
  }, [userProfile]);
}
