
import React from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { supabase } from '@/integrations/supabase/client';

export function useThemeInitializer() {
  const { userProfile } = useAuth();

  React.useEffect(() => {
    const initializeTheme = async () => {
      // Cargar tema desde localStorage primero para evitar parpadeo
      const savedTheme = localStorage.getItem('theme');
      const savedPalette = localStorage.getItem('colorPalette');
      
      if (savedTheme) {
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      } else {
        // Si no hay tema guardado, usar el tema del sistema
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.classList.toggle('dark', systemPrefersDark);
        localStorage.setItem('theme', systemPrefersDark ? 'dark' : 'light');
      }
      
      if (savedPalette) {
        try {
          const palette = JSON.parse(savedPalette);
          const root = document.documentElement;
          if (palette.primary) root.style.setProperty('--primary', palette.primary);
          if (palette.secondary) root.style.setProperty('--secondary', palette.secondary);
          if (palette.accent) root.style.setProperty('--accent', palette.accent);
          if (palette.primary) root.style.setProperty('--ring', palette.primary);
        } catch (error) {
          console.error('Error parsing saved palette:', error);
        }
      }

      // Si hay usuario logueado, cargar sus preferencias
      if (userProfile?.usuario_id) {
        try {
          const { data: prefData } = await supabase
            .from('preferencias_usuario')
            .select(`
              tema_id,
              paleta_id,
              temas (tema_valor),
              paletas (paleta_primario, paleta_secundario, paleta_acento)
            `)
            .eq('usuario_id', userProfile.usuario_id)
            .maybeSingle();

          if (prefData) {
            // Aplicar tema
            if (prefData.temas?.tema_valor) {
              const isDark = prefData.temas.tema_valor === 'dark';
              document.documentElement.classList.toggle('dark', isDark);
              localStorage.setItem('theme', prefData.temas.tema_valor);
            }

            // Aplicar paleta
            if (prefData.paletas) {
              const hexToHsl = (hex: string) => {
                const r = parseInt(hex.slice(1, 3), 16) / 255;
                const g = parseInt(hex.slice(3, 5), 16) / 255;
                const b = parseInt(hex.slice(5, 7), 16) / 255;
                
                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);
                let h, s, l = (max + min) / 2;
                
                if (max === min) {
                  h = s = 0;
                } else {
                  const d = max - min;
                  s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                  switch (max) {
                    case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                    case g: h = (b - r) / d + 2; break;
                    case b: h = (r - g) / d + 4; break;
                    default: h = 0;
                  }
                  h /= 6;
                }
                
                return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
              };

              const root = document.documentElement;
              const primaryHsl = hexToHsl(prefData.paletas.paleta_primario);
              const secondaryHsl = hexToHsl(prefData.paletas.paleta_secundario);
              const accentHsl = hexToHsl(prefData.paletas.paleta_acento);
              
              root.style.setProperty('--primary', primaryHsl);
              root.style.setProperty('--secondary', secondaryHsl);
              root.style.setProperty('--accent', accentHsl);
              root.style.setProperty('--ring', primaryHsl);

              // Guardar en localStorage
              localStorage.setItem('colorPalette', JSON.stringify({
                primary: primaryHsl,
                secondary: secondaryHsl,
                accent: accentHsl
              }));
            }
          }
        } catch (error) {
          console.error('Error loading user theme preferences:', error);
        }
      }
    };

    initializeTheme();
  }, [userProfile]);
}
