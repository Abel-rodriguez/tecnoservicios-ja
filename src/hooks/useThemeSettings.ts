
import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Tema, Paleta, PreferenciaUsuario } from '@/types/database';

export function useThemeSettings() {
  const { toast } = useToast();
  const { userProfile } = useAuth();
  const [temas, setTemas] = useState<Tema[]>([]);
  const [paletas, setPaletas] = useState<Paleta[]>([]);
  const [preferencias, setPreferencias] = useState<PreferenciaUsuario | null>(null);
  const [temaSeleccionado, setTemaSeleccionado] = useState<number | null>(null);
  const [paletaSeleccionada, setPaletaSeleccionada] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Función para convertir hex a HSL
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

  // Función para aplicar tema
  const applyTheme = (tema: Tema) => {
    const isDark = tema.tema_valor === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    
    // Guardar en localStorage para persistencia
    localStorage.setItem('theme', tema.tema_valor);
  };

  // Función para aplicar paleta de colores
  const applyColorPalette = (paleta: Paleta) => {
    const root = document.documentElement;
    
    const primaryHsl = hexToHsl(paleta.paleta_primario);
    const secondaryHsl = hexToHsl(paleta.paleta_secundario);
    const accentHsl = hexToHsl(paleta.paleta_acento);
    
    root.style.setProperty('--primary', primaryHsl);
    root.style.setProperty('--secondary', secondaryHsl);
    root.style.setProperty('--accent', accentHsl);
    root.style.setProperty('--ring', primaryHsl);
    
    // Guardar en localStorage para persistencia
    localStorage.setItem('colorPalette', JSON.stringify({
      primary: primaryHsl,
      secondary: secondaryHsl,
      accent: accentHsl
    }));
  };

  // Función para cargar tema desde localStorage
  const loadThemeFromStorage = () => {
    const savedTheme = localStorage.getItem('theme');
    const savedPalette = localStorage.getItem('colorPalette');
    
    if (savedTheme) {
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
    
    if (savedPalette) {
      try {
        const palette = JSON.parse(savedPalette);
        const root = document.documentElement;
        root.style.setProperty('--primary', palette.primary);
        root.style.setProperty('--secondary', palette.secondary);
        root.style.setProperty('--accent', palette.accent);
        root.style.setProperty('--ring', palette.primary);
      } catch (error) {
        console.error('Error parsing saved palette:', error);
      }
    }
  };

  // Cargar temas y paletas disponibles
  useEffect(() => {
    const fetchTemasPaletas = async () => {
      try {
        // Cargar tema desde localStorage inmediatamente
        loadThemeFromStorage();
        
        // Obtener temas
        const { data: temasData, error: temasError } = await supabase
          .from('temas')
          .select('*')
          .order('tema_id');
        
        if (temasError) throw temasError;
        setTemas(temasData || []);
        
        // Obtener paletas
        const { data: paletasData, error: paletasError } = await supabase
          .from('paletas')
          .select('*')
          .order('paleta_id');
        
        if (paletasError) throw paletasError;
        setPaletas(paletasData || []);
        
        // Obtener preferencias del usuario si existe userProfile
        if (userProfile?.usuario_id) {
          const { data: prefData, error: prefError } = await supabase
            .from('preferencias_usuario')
            .select('*')
            .eq('usuario_id', userProfile.usuario_id)
            .maybeSingle();
          
          if (prefError && prefError.code !== 'PGRST116') {
            console.error('Error fetching preferences:', prefError);
          }
          
          if (prefData) {
            setPreferencias(prefData as PreferenciaUsuario);
            setTemaSeleccionado(prefData.tema_id);
            setPaletaSeleccionada(prefData.paleta_id);
            
            // Aplicar tema y paleta guardados
            const temaGuardado = temasData?.find(t => t.tema_id === prefData.tema_id);
            const paletaGuardada = paletasData?.find(p => p.paleta_id === prefData.paleta_id);
            
            if (temaGuardado) applyTheme(temaGuardado);
            if (paletaGuardada) applyColorPalette(paletaGuardada);
          } else {
            // Set defaults if no preferences exist
            if (temasData && temasData.length > 0) {
              setTemaSeleccionado(temasData[0].tema_id);
              applyTheme(temasData[0]);
            }
            if (paletasData && paletasData.length > 0) {
              setPaletaSeleccionada(paletasData[0].paleta_id);
              applyColorPalette(paletasData[0]);
            }
          }
        }
      } catch (error) {
        console.error('Error al cargar temas y paletas:', error);
        toast({
          title: 'Error',
          description: 'No se pudieron cargar las opciones de apariencia',
          variant: 'destructive',
        });
      }
    };
    
    fetchTemasPaletas();
  }, [userProfile, toast]);

  const saveThemeSettings = async () => {
    try {
      setIsLoading(true);
      
      if (!userProfile?.usuario_id) {
        toast({
          title: 'Error',
          description: 'Debes iniciar sesión para guardar preferencias',
          variant: 'destructive',
        });
        return;
      }
      
      if (temaSeleccionado === null || paletaSeleccionada === null) {
        toast({
          title: 'Error',
          description: 'Debes seleccionar un tema y una paleta',
          variant: 'destructive',
        });
        return;
      }
      
      if (preferencias) {
        // Actualizar preferencias existentes
        const { error } = await supabase
          .from('preferencias_usuario')
          .update({
            tema_id: temaSeleccionado,
            paleta_id: paletaSeleccionada,
          })
          .eq('usuario_id', userProfile.usuario_id);
        
        if (error) throw error;
      } else {
        // Crear nuevas preferencias
        const { error } = await supabase
          .from('preferencias_usuario')
          .insert({
            usuario_id: userProfile.usuario_id,
            tema_id: temaSeleccionado,
            paleta_id: paletaSeleccionada,
            idioma_id: 1, // Español por defecto
            notificaciones_email: true
          });
        
        if (error) throw error;
      }
      
      toast({
        title: 'Éxito',
        description: 'Preferencias de apariencia guardadas correctamente',
      });
      
      // Aplicar cambios inmediatamente
      const temaSeleccionadoObj = temas.find(t => t.tema_id === temaSeleccionado);
      const paletaSeleccionadaObj = paletas.find(p => p.paleta_id === paletaSeleccionada);
      
      if (temaSeleccionadoObj) {
        applyTheme(temaSeleccionadoObj);
      }
      
      if (paletaSeleccionadaObj) {
        applyColorPalette(paletaSeleccionadaObj);
      }
    } catch (error) {
      console.error('Error al guardar preferencias:', error);
      toast({
        title: 'Error',
        description: 'No se pudieron guardar las preferencias',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    temas,
    paletas,
    temaSeleccionado,
    setTemaSeleccionado,
    paletaSeleccionada,
    setPaletaSeleccionada,
    saveThemeSettings,
    isLoading
  };
}
