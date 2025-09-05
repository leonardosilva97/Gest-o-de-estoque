import { useTheme } from '../contexts/ThemeContext';

/**
 * Hook personalizado para acessar facilmente as cores do tema
 * Fornece acesso direto às cores e funções utilitárias
 */
export const useColors = () => {
  const { colors, getColor, getGradient, gradients } = useTheme();

  return {
    // Cores principais
    brand: colors.brand,
    gold: colors.gold,
    black: colors.black,
    gray: colors.gray,
    white: colors.white,
    
    // Gradientes
    gradients,
    
    // Funções utilitárias
    getColor,
    getGradient,
    
    // Helpers para cores mais usadas
    primary: colors.brand,
    text: {
      primary: colors.black.DEFAULT,
      secondary: colors.gray[600],
      muted: colors.gray[400],
      inverse: colors.white.DEFAULT,
    },
    background: {
      primary: colors.white.DEFAULT,
      secondary: colors.gray[50],
      muted: colors.gray[100],
      dark: colors.black.DEFAULT,
    },
    border: {
      light: colors.gray[200],
      medium: colors.gray[300],
      dark: colors.gray[400],
    },
    
    // Cores de estado usando brand
    success: colors.brand[600],
    warning: colors.gold[200],
    error: colors.black[800],
  };
};

export default useColors;