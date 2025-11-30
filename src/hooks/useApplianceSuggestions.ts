import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface ApplianceSuggestion {
  value: string;
  label: string;
  frequency: number;
}

interface BrandSuggestion {
  value: string;
  label: string;
  frequency: number;
}

// Lista predefinida de electrodomésticos comunes
const COMMON_APPLIANCES = [
  'Licuadora',
  'Secador de Pelo',
  'Plancha de Ropa',
  'Plancha de Cabello',
  'Televisor',
  'Microondas',
  'Cepillo Secador',
  'Refrigerador',
  'Lavadora',
  'Aspiradora',
  'Cafetera',
  'Ventilador',
  'Aire Acondicionado',
  'Batidora',
  'Tostadora',
  'Horno Eléctrico',
  'Freidora de Aire',
  'Procesador de Alimentos',
  'Rizador de Cabello',
  'Afeitadora Eléctrica',
  'Plancha de Vapor',
  'Sandwichera',
  'Waflera',
  'Olla Arrocera',
  'Olla de Presión Eléctrica',
  'Olla Slow Cooker',
  'Extractor de Jugos',
  'Exprimidor',
  'Picadora',
  'Abridor de Latas Eléctrico',
  'Cuchillo Eléctrico',
  'Báscula de Cocina',
  'Máquina de Afeitar',
  'Depiladora',
  'Cortadora de Cabello',
  'Secador de Uñas',
  'Alisadora de Cabello',
  'Tenaza',
  'Cepillo Alisador',
  'Radio',
  'Equipo de Sonido',
  'Bocina Bluetooth',
  'DVD',
  'Decodificador',
  'Consola de Videojuegos',
  'Monitor',
  'Impresora',
  'Router',
  'Extensión Eléctrica',
  'Regulador de Voltaje',
  'UPS',
  'Lampara',
  'Humidificador',
  'Purificador de Aire',
  'Calentador de Agua',
  'Dispensador de Agua',
  'Hervidor Eléctrico',
  'Molinillo de Café',
  'Máquina de Café Espresso',
  'Tetera Eléctrica',
  'Fondue Eléctrico',
  'Parrilla Eléctrica',
  'Asador',
  'Horno Tostador',
  'Deshidratador de Alimentos',
  'Selladora al Vacío',
  'Máquina para Hacer Pan',
  'Yogurtera',
  'Heladera',
  'Máquina de Palomitas',
  'Molinillo de Carne',
  'Rebanadora',
];

// Lista predefinida de marcas comunes
const COMMON_BRANDS = [
  'Oster',
  'BaByliss',
  'BaByLiss PRO',
  'Daewoo',
  'Samsung',
  'LG',
  'Whirlpool',
  'Panasonic',
  'Philips',
  'Black+Decker',
  'Black & Decker',
  'Hamilton Beach',
  'Braun',
  'Remington',
  'Sony',
  'Electrolux',
  'Mabe',
  'General Electric',
  'GE',
  'Haceb',
  'Imusa',
  'IMUSA',
  'T-fal',
  'Tefal',
  'Cuisinart',
  'Westinghouse',
  'Frigidaire',
  'Bosch',
  'Siemens',
  'Toshiba',
  'Sharp',
  'Sanyo',
  'Hitachi',
  'Midea',
  'Haier',
  'Hisense',
  'TCL',
  'Philco',
  'Nex',
  'Sindelen',
  'Thomas',
  'Keyton',
  'Kalley',
  'Royal',
  'Miray',
  'Recco',
  'Umco',
  'Rival',
  'KitchenAid',
  'Moulinex',
  'Russell Hobbs',
  'Breville',
  'Ninja',
  'Instant Pot',
  'Crock-Pot',
  'De longhi',
  'DeLonghi',
  'Rowenta',
  'Conair',
  'Revlon',
  'Wahl',
  'Andis',
  'Gama',
  'CHI',
  'GHD',
  'Hot Tools',
  'Karmin',
  'Infinity',
  'Cloud Nine',
  'Paul Mitchell',
  'AOC',
  'Riviera',
  'Siragon',
  'Admiral',
  'Bionaire',
  'Holmes',
  'Lasko',
  'Honeywell',
  'Vornado',
  'Sunbeam',
  'Mr. Coffee',
  'Keurig',
  'Nespresso',
  'Dolce Gusto',
  'Presto',
  'Proctor Silex',
  'Magic Bullet',
  'NutriBullet',
  'Vitamix',
  'Blendtec',
  'Krups',
  'Farberware',
  'Continental Electric',
  'Signature',
  'Home Elements',
];

export function useApplianceSuggestions() {
  return useQuery({
    queryKey: ['appliance-suggestions'],
    queryFn: async () => {
      // Obtener todos los electrodomésticos de la base de datos
      const { data, error } = await supabase
        .from('electrodomesticos')
        .select('elec_nombre_obj')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching appliance suggestions:', error);
        // Si hay error, retornar solo las predefinidas
        return COMMON_APPLIANCES.map(name => ({
          value: name,
          label: name,
          frequency: 0,
        }));
      }

      // Contar frecuencia de cada electrodoméstico
      const frequencyMap = new Map<string, number>();
      data?.forEach((item) => {
        const name = item.elec_nombre_obj.trim();
        if (name) {
          frequencyMap.set(name, (frequencyMap.get(name) || 0) + 1);
        }
      });

      // Convertir a array y combinar con predefinidos
      const dbSuggestions: ApplianceSuggestion[] = Array.from(frequencyMap.entries())
        .map(([value, frequency]) => ({
          value,
          label: value,
          frequency,
        }))
        .filter(item => item.frequency >= 2); // Solo mostrar los que aparecen al menos 2 veces

      // Agregar predefinidos que no estén en DB
      const allSuggestions = [...dbSuggestions];
      COMMON_APPLIANCES.forEach(name => {
        if (!allSuggestions.find(s => s.value.toLowerCase() === name.toLowerCase())) {
          allSuggestions.push({
            value: name,
            label: name,
            frequency: 0,
          });
        }
      });

      return allSuggestions;
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 30 * 60 * 1000, // 30 minutos (antes cacheTime)
  });
}

export function useBrandSuggestions() {
  return useQuery({
    queryKey: ['brand-suggestions'],
    queryFn: async () => {
      // Obtener todas las marcas de la base de datos
      const { data, error } = await supabase
        .from('electrodomesticos')
        .select('modelo')
        .not('modelo', 'is', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching brand suggestions:', error);
        // Si hay error, retornar solo las predefinidas
        return COMMON_BRANDS.map(name => ({
          value: name,
          label: name,
          frequency: 0,
        }));
      }

      // Contar frecuencia de cada marca
      const frequencyMap = new Map<string, number>();
      data?.forEach((item) => {
        const brand = item.modelo?.trim();
        if (brand) {
          frequencyMap.set(brand, (frequencyMap.get(brand) || 0) + 1);
        }
      });

      // Convertir a array y combinar con predefinidos
      const dbSuggestions: BrandSuggestion[] = Array.from(frequencyMap.entries())
        .map(([value, frequency]) => ({
          value,
          label: value,
          frequency,
        }))
        .filter(item => item.frequency >= 2); // Solo mostrar los que aparecen al menos 2 veces

      // Agregar predefinidos que no estén en DB
      const allSuggestions = [...dbSuggestions];
      COMMON_BRANDS.forEach(name => {
        if (!allSuggestions.find(s => s.value.toLowerCase() === name.toLowerCase())) {
          allSuggestions.push({
            value: name,
            label: name,
            frequency: 0,
          });
        }
      });

      return allSuggestions;
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 30 * 60 * 1000, // 30 minutos
  });
}
