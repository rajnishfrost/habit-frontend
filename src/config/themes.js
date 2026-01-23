export const themes = {
  black: {
    name: 'Black',
    colors: {
      primaryColor: '#4ade80',
      primaryDark: '#22c55e',
      bgColor: '#000000',
      cardBg: '#0a0a0a',
      textPrimary: '#ffffff',
      textSecondary: '#a0a0a0',
      borderColor: '#1a1a1a',
      dangerColor: '#ef4444'
    }
  },
  white: {
    name: 'White',
    colors: {
      primaryColor: '#22c55e',
      primaryDark: '#16a34a',
      bgColor: '#ffffff',
      cardBg: '#f5f5f5',
      textPrimary: '#000000',
      textSecondary: '#666666',
      borderColor: '#e0e0e0',
      dangerColor: '#dc2626'
    }
  },
  dark: {
    name: 'Dark',
    colors: {
      primaryColor: '#4ade80',
      primaryDark: '#22c55e',
      bgColor: '#0f172a',
      cardBg: '#1e293b',
      textPrimary: '#f1f5f9',
      textSecondary: '#94a3b8',
      borderColor: '#334155',
      dangerColor: '#ef4444'
    }
  },
  light: {
    name: 'Light',
    colors: {
      primaryColor: '#22c55e',
      primaryDark: '#16a34a',
      bgColor: '#f8fafc',
      cardBg: '#ffffff',
      textPrimary: '#0f172a',
      textSecondary: '#64748b',
      borderColor: '#e2e8f0',
      dangerColor: '#dc2626'
    }
  },
  red: {
    name: 'Red',
    colors: {
      primaryColor: '#f87171',
      primaryDark: '#ef4444',
      bgColor: '#1a0f0f',
      cardBg: '#2d1a1a',
      textPrimary: '#fef2f2',
      textSecondary: '#fca5a5',
      borderColor: '#450a0a',
      dangerColor: '#b91c1c'
    }
  },
  green: {
    name: 'Green',
    colors: {
      primaryColor: '#4ade80',
      primaryDark: '#22c55e',
      bgColor: '#0f172a',
      cardBg: '#1e293b',
      textPrimary: '#f1f5f9',
      textSecondary: '#94a3b8',
      borderColor: '#334155',
      dangerColor: '#ef4444'
    }
  },
  blue: {
    name: 'Blue',
    colors: {
      primaryColor: '#60a5fa',
      primaryDark: '#3b82f6',
      bgColor: '#0c1222',
      cardBg: '#1e293b',
      textPrimary: '#f1f5f9',
      textSecondary: '#94a3b8',
      borderColor: '#1e3a5f',
      dangerColor: '#ef4444'
    }
  },
  purple: {
    name: 'Purple',
    colors: {
      primaryColor: '#c084fc',
      primaryDark: '#a855f7',
      bgColor: '#1a0f2e',
      cardBg: '#2d1b4e',
      textPrimary: '#faf5ff',
      textSecondary: '#d8b4fe',
      borderColor: '#4c1d95',
      dangerColor: '#ef4444'
    }
  },
  custom: {
    name: 'Custom',
    colors: {
      primaryColor: '#4ade80',
      primaryDark: '#22c55e',
      bgColor: '#0f172a',
      cardBg: '#1e293b',
      textPrimary: '#f1f5f9',
      textSecondary: '#94a3b8',
      borderColor: '#334155',
      dangerColor: '#ef4444'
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
