import React, { createContext, useContext, useState, useEffect } from 'react';

// Theme definitions
export const themes = {
  viper: {
    name: 'Viper',
    colors: {
      primary: '#10b981', // emerald-500
      secondary: '#f43f5e', // rose-500
      accent: '#fbbf24', // amber-400
      background: '#000000', // black
      surface: '#0a0a0a', // near black
      surfaceLight: '#171717', // gray-900
      text: '#ffffff', // white
      textMuted: '#94a3b8', // slate-400
      textDim: '#64748b', // slate-500
      border: '#1a1a1a', // dark gray
      success: '#10b981',
      error: '#f43f5e',
      warning: '#fbbf24',
    },
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#3b82f6', // blue-500
      secondary: '#8b5cf6', // violet-500
      accent: '#06b6d4', // cyan-500
      background: '#0f172a', // slate-900
      surface: '#1e293b', // slate-800
      surfaceLight: '#334155', // slate-700
      text: '#f1f5f9', // slate-100
      textMuted: '#cbd5e1', // slate-300
      textDim: '#94a3b8', // slate-400
      border: '#334155', // slate-700
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
    },
  },
  light: {
    name: 'Light',
    colors: {
      primary: '#2563eb', // blue-600
      secondary: '#7c3aed', // violet-600
      accent: '#0891b2', // cyan-600
      background: '#ffffff', // white
      surface: '#f8fafc', // slate-50
      surfaceLight: '#f1f5f9', // slate-100
      text: '#0f172a', // slate-900
      textMuted: '#475569', // slate-600
      textDim: '#64748b', // slate-500
      border: '#e2e8f0', // slate-200
      success: '#059669',
      error: '#dc2626',
      warning: '#d97706',
    },
  },
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Initialize with saved theme from localStorage or default to 'viper'
  const [currentTheme, setCurrentTheme] = useState(() => {
    const savedTheme = localStorage.getItem('viper-theme');
    return savedTheme && themes[savedTheme] ? savedTheme : 'viper';
  });

  // Apply theme to document root
  useEffect(() => {
    const theme = themes[currentTheme];
    const root = document.documentElement;

    // Apply CSS variables
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    // Save to localStorage
    localStorage.setItem('viper-theme', currentTheme);

    // Add theme class to body
    document.body.className = `theme-${currentTheme}`;
  }, [currentTheme]);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  const value = {
    currentTheme,
    theme: themes[currentTheme],
    themes,
    changeTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeContext;
