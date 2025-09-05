import React from 'react';
import { useColors } from '../hooks/useColors';
import { useTheme } from '../contexts/ThemeContext';

/**
 * Exemplo de como usar as cores do tema nos componentes
 * Este arquivo demonstra as diferentes formas de acessar e usar as cores
 */
const ThemeUsageExample: React.FC = () => {
  const colors = useColors();
  const { getColor, getGradient } = useTheme();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: colors.text.primary }}>
        Exemplo de Uso do Tema
      </h1>

      {/* Usando cores diretas do hook */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div 
          className="p-4 rounded-lg" 
          style={{ backgroundColor: colors.brand[100], color: colors.text.primary }}
        >
          <h3 className="font-semibold mb-2">Cor Brand 100</h3>
          <p>Usando colors.brand[100]</p>
        </div>

        <div 
          className="p-4 rounded-lg" 
          style={{ backgroundColor: colors.gold[100], color: colors.text.primary }}
        >
          <h3 className="font-semibold mb-2">Cor Gold 100</h3>
          <p>Usando colors.gold[100]</p>
        </div>

        <div 
          className="p-4 rounded-lg" 
          style={{ backgroundColor: colors.gray[100], color: colors.text.primary }}
        >
          <h3 className="font-semibold mb-2">Cor Gray 100</h3>
          <p>Usando colors.gray[100]</p>
        </div>
      </div>

      {/* Usando helpers de cores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div 
          className="p-4 rounded-lg" 
          style={{ backgroundColor: colors.background.secondary, color: colors.text.secondary }}
        >
          <h3 className="font-semibold mb-2">Background Secundário</h3>
          <p>Usando colors.background.secondary</p>
        </div>

        <div 
          className="p-4 rounded-lg border" 
          style={{ 
            backgroundColor: colors.background.primary, 
            color: colors.text.primary,
            borderColor: colors.border.light
          }}
        >
          <h3 className="font-semibold mb-2">Background Primário</h3>
          <p>Com borda light</p>
        </div>
      </div>

      {/* Usando gradientes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div 
          className="p-6 rounded-lg text-white" 
          style={{ background: colors.gradients.brand }}
        >
          <h3 className="font-semibold mb-2">Gradiente Brand</h3>
          <p>Usando colors.gradients.brand</p>
        </div>

        <div 
          className="p-6 rounded-lg text-white" 
          style={{ background: colors.gradients.gold }}
        >
          <h3 className="font-semibold mb-2">Gradiente Gold</h3>
          <p>Usando colors.gradients.gold</p>
        </div>
      </div>

      {/* Usando funções getColor e getGradient */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div 
          className="p-4 rounded-lg" 
          style={{ backgroundColor: getColor('brand', 200), color: colors.text.primary }}
        >
          <h3 className="font-semibold mb-2">Usando getColor</h3>
          <p>getColor('brand', 200)</p>
        </div>

        <div 
          className="p-6 rounded-lg text-white" 
          style={{ background: getGradient('brandHover') }}
        >
          <h3 className="font-semibold mb-2">Usando getGradient</h3>
          <p>getGradient('brandHover')</p>
        </div>
      </div>

      {/* Cores de estado */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          className="p-4 rounded-lg text-white" 
          style={{ backgroundColor: colors.success }}
        >
          <h3 className="font-semibold mb-2">Sucesso</h3>
          <p>colors.success</p>
        </div>

        <div 
          className="p-4 rounded-lg text-white" 
          style={{ backgroundColor: colors.warning }}
        >
          <h3 className="font-semibold mb-2">Aviso</h3>
          <p>colors.warning</p>
        </div>

        <div 
          className="p-4 rounded-lg text-white" 
          style={{ backgroundColor: colors.error }}
        >
          <h3 className="font-semibold mb-2">Erro</h3>
          <p>colors.error</p>
        </div>
      </div>

      {/* Exemplo com classes Tailwind */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold" style={{ color: colors.text.primary }}>
          Usando Classes Tailwind
        </h2>
        
        <div className="bg-brand-100 text-brand-700 p-4 rounded-lg">
          <p>Usando classes Tailwind: bg-brand-100 text-brand-700</p>
        </div>
        
        <div className="bg-gold-100 text-gold-200 p-4 rounded-lg">
          <p>Usando classes Tailwind: bg-gold-100 text-gold-200</p>
        </div>
        
        <div className="bg-gray-100 text-gray-800 p-4 rounded-lg">
          <p>Usando classes Tailwind: bg-gray-100 text-gray-800</p>
        </div>
      </div>
    </div>
  );
};

export default ThemeUsageExample;