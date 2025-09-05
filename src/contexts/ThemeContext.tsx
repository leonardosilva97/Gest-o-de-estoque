import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { theme as themeConfig } from '../theme';

export type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: typeof themeConfig.colors;
  gradients: typeof themeConfig.gradients;
  fonts: typeof themeConfig.fonts;
  shadows: typeof themeConfig.shadows;
  getColor: (colorPath: string, shade?: number) => string;
  getGradient: (gradientName: string) => string;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const theme = 'light';

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const toggleTheme = () => {};

  const getColor = (colorPath: string, shade: number = 500): string => {
    const [colorName, shadeStr] = colorPath.includes('.') 
      ? colorPath.split('.')
      : [colorPath, shade.toString()];
    
    const colorObj = themeConfig.colors[colorName as keyof typeof themeConfig.colors];
    if (!colorObj) return '#000000';
    
    if (typeof colorObj === 'string') return colorObj;
    if (typeof colorObj === 'object' && 'DEFAULT' in colorObj) {
      return colorObj.DEFAULT as string;
    }
    
    const finalShade = shadeStr || shade.toString();
    return (colorObj as any)[finalShade] || '#000000';
  };

  const getGradient = (gradientName: string): string => {
    return themeConfig.gradients[gradientName as keyof typeof themeConfig.gradients] || '';
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      toggleTheme,
      colors: themeConfig.colors,
      gradients: themeConfig.gradients,
      fonts: themeConfig.fonts,
      shadows: themeConfig.shadows,
      getColor,
      getGradient
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook personalizado para usar o tema
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
};