
import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'system';

export function useLocalTheme() {
  const [theme, setTheme] = useState<Theme>('system');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Cargar tema guardado o usar 'system' por defecto
    const savedTheme = (localStorage.getItem('landing-theme') as Theme) || 'system';
    setTheme(savedTheme);
    
    // Aplicar tema
    applyTheme(savedTheme);
    
    // Escuchar cambios en las preferencias del sistema
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        applyTheme('system');
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const applyTheme = (selectedTheme: Theme) => {
    let shouldBeDark = false;
    
    if (selectedTheme === 'system') {
      shouldBeDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } else {
      shouldBeDark = selectedTheme === 'dark';
    }
    
    setIsDarkMode(shouldBeDark);
    document.documentElement.classList.toggle('dark', shouldBeDark);
  };

  const toggleTheme = () => {
    let newTheme: Theme;
    
    if (theme === 'system') {
      newTheme = 'light';
    } else if (theme === 'light') {
      newTheme = 'dark';
    } else {
      newTheme = 'system';
    }
    
    setTheme(newTheme);
    localStorage.setItem('landing-theme', newTheme);
    applyTheme(newTheme);
  };

  return { 
    isDarkMode, 
    theme,
    toggleTheme
  };
}
