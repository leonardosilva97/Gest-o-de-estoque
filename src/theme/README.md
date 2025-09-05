# Sistema de Tema - Clínica SaaS

Este projeto possui um sistema completo de tema que integra as cores personalizadas com Tailwind CSS e React Context.

## Estrutura do Sistema

### 1. Configuração das Cores (`tailwind.config.js`)

As cores estão definidas no Tailwind CSS:

```javascript
colors: {
  brand: {
    50: '#F2DB96',
    100: '#E2D3B4',
    // ... outros tons
  },
  gold: {
    100: '#F2DB96',
    200: '#CC990C',
  },
  black: {
    DEFAULT: '#000000',
    900: '#181818',
    // ... outros tons
  },
  gray: {
    50: '#FAFAFA',
    // ... outros tons
  },
  white: {
    DEFAULT: '#FFFFFF',
  }
}
```

### 2. Tema JavaScript (`src/theme/index.ts`)

Contém as mesmas cores em formato JavaScript para uso programático.

### 3. Context Provider (`src/contexts/ThemeContext.tsx`)

Fornece acesso ao tema em toda a aplicação:

```typescript
interface ThemeContextType {
  theme: Theme; // 'light' | 'dark'
  toggleTheme: () => void;
  colors: typeof themeConfig.colors;
  gradients: typeof themeConfig.gradients;
  getColor: (colorPath: string, shade?: number) => string;
  getGradient: (gradientName: string) => string;
}
```

### 4. Hook de Cores (`src/hooks/useColors.ts`)

Hook especializado para facilitar o acesso às cores:

```typescript
const colors = useColors();
// Acesso direto às cores
colors.brand[100]
colors.gold[200]
colors.text.primary
colors.background.secondary
```

## Como Usar

### 1. Com Classes Tailwind (Recomendado)

```jsx
<div className="bg-brand-100 text-brand-700 p-4">
  Conteúdo com cores do tema
</div>
```

### 2. Com Hook useColors

```jsx
import { useColors } from '../hooks/useColors';

const MyComponent = () => {
  const colors = useColors();
  
  return (
    <div style={{ backgroundColor: colors.brand[100], color: colors.text.primary }}>
      Conteúdo estilizado
    </div>
  );
};
```

### 3. Com Hook useTheme (Mais Avançado)

```jsx
import { useTheme } from '../contexts/ThemeContext';

const MyComponent = () => {
  const { getColor, getGradient, theme } = useTheme();
  
  return (
    <div 
      style={{ 
        backgroundColor: getColor('brand', 100),
        background: getGradient('brand')
      }}
    >
      Tema atual: {theme}
    </div>
  );
};
```

## Cores Disponíveis

### Cores Principais
- `brand`: Tons de bege/dourado (50-900)
- `gold`: Tons dourados (100, 200)
- `black`: Tons de preto (DEFAULT, 700-900)
- `gray`: Tons de cinza (50-900)
- `white`: Branco (DEFAULT)

### Helpers de Cores (useColors)
- `colors.text.primary`: Texto principal
- `colors.text.secondary`: Texto secundário
- `colors.text.muted`: Texto esmaecido
- `colors.background.primary`: Fundo principal
- `colors.background.secondary`: Fundo secundário
- `colors.border.light/medium/dark`: Bordas

### Gradientes
- `brand`: Gradiente principal da marca
- `brandHover`: Gradiente para hover
- `gold`: Gradiente dourado
- `goldReverse`: Gradiente dourado invertido

## Modo Escuro

O sistema suporta modo escuro automaticamente:

```jsx
const { theme, toggleTheme } = useTheme();

<button onClick={toggleTheme}>
  Alternar para {theme === 'light' ? 'escuro' : 'claro'}
</button>
```

## Exemplo Completo

Veja o arquivo `src/examples/ThemeUsageExample.tsx` para um exemplo completo de como usar todas as funcionalidades do sistema de tema.