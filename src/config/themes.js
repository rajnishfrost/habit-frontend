export const themes = {
  black: {
    name: 'Black',
    colors: {
      primaryColor: '#ffffff',
      primaryDark: '#e0e0e0',
      bgColor: '#000000',
      cardBg: '#1a1a1a',
      textPrimary: '#ffffff',
      textSecondary: '#b0b0b0',
      borderColor: '#404040',
      dangerColor: '#ffffff'
    }
  },
  white: {
    name: 'White',
    colors: {
      primaryColor: '#000000',
      primaryDark: '#1a1a1a',
      bgColor: '#ffffff',
      cardBg: '#f5f5f5',
      textPrimary: '#000000',
      textSecondary: '#666666',
      borderColor: '#e0e0e0',
      dangerColor: '#000000'
    }
  }
};

export const applyTheme = (themeColors) => {
  const root = document.documentElement;
  root.style.setProperty('--primary-color', themeColors.primaryColor);
  root.style.setProperty('--primary-dark', themeColors.primaryDark);
  root.style.setProperty('--bg-color', themeColors.bgColor);
  root.style.setProperty('--card-bg', themeColors.cardBg);
  root.style.setProperty('--text-primary', themeColors.textPrimary);
  root.style.setProperty('--text-secondary', themeColors.textSecondary);
  root.style.setProperty('--border-color', themeColors.borderColor);
  root.style.setProperty('--danger-color', themeColors.dangerColor);
};
