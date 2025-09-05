// Tema global configurável para facilitar customização por cliente

export const theme = {
  colors: {
    brand: {
      50: '#F2DB96',
      100: '#E2D3B4',
      200: '#D3BFA3',
      300: '#AC8F6D',
      400: '#CC990C',
      500: '#F2DB96',
      600: '#CC990C',
      700: '#AC8F6D',
      800: '#D3BFA3',
      900: '#E2D3B4',
    },
    gold: {
      100: '#F2DB96',
      200: '#CC990C',
    },
    black: {
      DEFAULT: '#000000',
      900: '#181818',
      800: '#222222',
      700: '#2D2D2D',
    },
    gray: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#E5E5E5',
      300: '#D4D4D4',
      400: '#A3A3A3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
    },
    white: {
      DEFAULT: '#FFFFFF',
    },
  },
  gradients: {
    brand: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)',
    brandHover: 'linear-gradient(135deg, #E2D3B4 0%, #AC8F6D 100%)',
    gold: 'linear-gradient(90deg, #F2DB96 0%, #CC990C 100%)',
    goldReverse: 'linear-gradient(90deg, #CC990C 0%, #F2DB96 100%)',
  },
  fonts: {
    primary: 'Forum, serif',
    decorative: 'Distant Stroke, serif',
    body: 'Inter, system-ui, sans-serif',
  },
  shadows: {
    soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
    medium: '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    strong: '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 2px 10px -2px rgba(0, 0, 0, 0.05)',
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    '3xl': '2rem',
    full: '9999px',
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    '2xl': '4rem',
    '3xl': '6rem',
  },
};

// Utilitários para facilitar o uso do tema
export const getColor = (color: string, shade: number = 500) => {
  const [colorName, colorShade] = color.includes('-') ? color.split('-') : [color, shade.toString()];
  return theme.colors[colorName as keyof typeof theme.colors]?.[colorShade as keyof typeof theme.colors.primary] || color;
};

export const getGradient = (gradientName: keyof typeof theme.gradients) => {
  return theme.gradients[gradientName];
};

export const getFont = (fontName: keyof typeof theme.fonts) => {
  return theme.fonts[fontName];
};

export const getShadow = (shadowName: keyof typeof theme.shadows) => {
  return theme.shadows[shadowName];
};

export default theme;