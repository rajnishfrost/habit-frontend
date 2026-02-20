import { createContext, useContext, useState, useEffect } from 'react';
import { themes, applyTheme } from '../config/themes';
import { authAPI } from '../services/api';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('black');

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme');

    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
      applyTheme(themes[savedTheme].colors);
    } else {
      // Apply default black theme
      applyTheme(themes.black.colors);
    }

    // Listen for user theme loaded event from AuthContext
    const handleUserThemeLoaded = (event) => {
      const { theme } = event.detail;
      if (theme && themes[theme]) {
        setCurrentTheme(theme);
        localStorage.setItem('appTheme', theme);
        applyTheme(themes[theme].colors);
      }
    };

    window.addEventListener('userThemeLoaded', handleUserThemeLoaded);

    return () => {
      window.removeEventListener('userThemeLoaded', handleUserThemeLoaded);
    };
  }, []);

  const changeTheme = async (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('appTheme', themeName);
      applyTheme(themes[themeName].colors);

      // Save to database if user is logged in
      const token = localStorage.getItem('token');
      if (token) {
        try {
          await authAPI.updateTheme(themeName);
        } catch (error) {
          console.error('Failed to save theme to database:', error);
        }
      }
    }
  };

  // Function to set theme from user data (called on login)
  const setThemeFromUser = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('appTheme', themeName);
      applyTheme(themes[themeName].colors);
    }
  };

  const value = {
    currentTheme,
    themes,
    changeTheme,
    setThemeFromUser
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
