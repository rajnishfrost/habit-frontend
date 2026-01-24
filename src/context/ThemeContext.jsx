import { createContext, useContext, useState, useEffect } from 'react';
import { themes, applyTheme } from '../config/themes';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('dark');
  const [customColors, setCustomColors] = useState(null);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme');
    const savedCustomColors = localStorage.getItem('customThemeColors');

    if (savedTheme) {
      setCurrentTheme(savedTheme);

      if (savedTheme === 'custom' && savedCustomColors) {
        const colors = JSON.parse(savedCustomColors);
        setCustomColors(colors);
        applyTheme(colors);
      } else if (themes[savedTheme]) {
        applyTheme(themes[savedTheme].colors);
      }
    } else {
      // Apply default dark theme (Slate dark blue)
      applyTheme(themes.dark.colors);
    }
  }, []);

  const changeTheme = (themeName) => {
    setCurrentTheme(themeName);
    localStorage.setItem('appTheme', themeName);

    if (themeName === 'custom' && customColors) {
      applyTheme(customColors);
    } else if (themes[themeName]) {
      applyTheme(themes[themeName].colors);
    }
  };

  const updateCustomColors = (colors) => {
    setCustomColors(colors);
    localStorage.setItem('customThemeColors', JSON.stringify(colors));

    if (currentTheme === 'custom') {
      applyTheme(colors);
    }
  };

  const value = {
    currentTheme,
    customColors,
    themes,
    changeTheme,
    updateCustomColors
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
