// src/context/ThemeContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Accent, Flavor, ThemeContextType } from './themeTypes';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Flavor>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'latte' || saved === 'mocha') return saved as Flavor;
    }
    return 'mocha';
  });

  const [accent, setAccentState] = useState<Accent>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('accent');
      if (saved) return saved as Accent;
    }
    return 'blue';
  });

  const setTheme = (newTheme: Flavor) => {
    setThemeState(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const setAccent = (newAccent: Accent) => {
    setAccentState(newAccent);
    localStorage.setItem('accent', newAccent);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', accent);
  }, [theme, accent]);

  return (
    <ThemeContext.Provider value={{ theme, accent, setTheme, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
