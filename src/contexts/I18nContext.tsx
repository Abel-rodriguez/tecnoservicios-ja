
import React from 'react';
import { SupportedLanguage, TranslationKeys } from '@/types/i18n';
import { es } from '@/locales/es';
import { en } from '@/locales/en';
import { fr } from '@/locales/fr';
import { pt } from '@/locales/pt';
import { useAuth } from '@/components/auth/AuthProvider';
import { supabase } from '@/integrations/supabase/client';

interface I18nContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationKeys;
  isLoading: boolean;
}

// Inicializamos con un valor por defecto
const defaultContext: I18nContextType = {
  language: 'es',
  setLanguage: () => {},
  t: es,
  isLoading: true,
};

const I18nContext = React.createContext<I18nContextType>(defaultContext);

const translations: Record<SupportedLanguage, TranslationKeys> = {
  es,
  en,
  fr,
  pt,
};

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [language, setLanguageState] = React.useState<SupportedLanguage>('es');
  const [isLoading, setIsLoading] = React.useState(true);
  const { userProfile } = useAuth();

  // Cargar idioma inicial
  React.useEffect(() => {
    const loadInitialLanguage = async () => {
      try {
        // Primero intentar cargar desde localStorage
        const savedLanguage = localStorage.getItem('language') as SupportedLanguage;
        if (savedLanguage && ['es', 'en', 'fr', 'pt'].includes(savedLanguage)) {
          setLanguageState(savedLanguage);
          document.documentElement.lang = savedLanguage;
        }

        // Si hay usuario logueado, cargar su preferencia
        if (userProfile?.usuario_id) {
          const { data: prefData, error: prefError } = await supabase
            .from('preferencias_usuario')
            .select('idioma_id')
            .eq('usuario_id', userProfile.usuario_id)
            .maybeSingle();

          if (prefError) {
            console.error('Error fetching user preferences:', prefError);
          } else if (prefData?.idioma_id) {
            const { data: idiomaData, error: idiomaError } = await supabase
              .from('idiomas')
              .select('idioma_codigo')
              .eq('idioma_id', prefData.idioma_id)
              .maybeSingle();

            if (idiomaError) {
              console.error('Error fetching language data:', idiomaError);
            } else if (idiomaData?.idioma_codigo) {
              const userLang = idiomaData.idioma_codigo as SupportedLanguage;
              if (['es', 'en', 'fr', 'pt'].includes(userLang)) {
                setLanguageState(userLang);
                localStorage.setItem('language', userLang);
                document.documentElement.lang = userLang;
              }
            }
          }
        }
      } catch (error) {
        console.error('Error loading language preferences:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialLanguage();
  }, [userProfile]);

  const setLanguage = (lang: SupportedLanguage) => {
    console.log('Setting language to:', lang);
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    
    // Forzar re-render del componente
    setTimeout(() => {
      window.dispatchEvent(new Event('languagechange'));
    }, 0);
  };

  // Actualizar el idioma del documento cuando cambie el estado
  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const contextValue: I18nContextType = {
    language,
    setLanguage,
    t: translations[language],
    isLoading,
  };

  return (
    <I18nContext.Provider value={contextValue}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = React.useContext(I18nContext);
  return context;
}
