import React from 'react';
import Button from '../components/ui/Button';

const GoldenButtonExample: React.FC = () => {
  return (
    <div className="p-8 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Botões com Gradientes Dourados</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Botão Primary com gradiente dourado */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Botão Primary</h3>
          <Button variant="primary" size="md">
            Agendar Consulta
          </Button>
        </div>

        {/* Botão Gradient com gradiente dourado */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Botão Gradient</h3>
          <Button variant="gradient" size="md">
            Salvar Paciente
          </Button>
        </div>

        {/* Botão Outline com borda dourada */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Botão Outline</h3>
          <Button variant="outline" size="md">
            Cancelar
          </Button>
        </div>

        {/* Diferentes tamanhos */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Tamanhos</h3>
          <div className="space-y-3">
            <Button variant="primary" size="xs">
              Extra Small
            </Button>
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="md">
              Medium
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
          </div>
        </div>

        {/* Com ícones */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Com Ícones</h3>
          <div className="space-y-3">
            <Button 
              variant="primary" 
              size="md"
              leftIcon={<span>📅</span>}
            >
              Novo Agendamento
            </Button>
            <Button 
              variant="gradient" 
              size="md"
              rightIcon={<span>💾</span>}
            >
              Salvar Dados
            </Button>
          </div>
        </div>

        {/* Estados */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Estados</h3>
          <div className="space-y-3">
            <Button variant="primary" size="md">
              Normal
            </Button>
            <Button variant="primary" size="md" disabled>
              Desabilitado
            </Button>
            <Button variant="primary" size="md" isLoading>
              Carregando...
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Exemplo de Uso em Formulário</h3>
        <div className="max-w-md">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do Paciente
              </label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Digite o nome..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data da Consulta
              </label>
              <input 
                type="date" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <div className="flex space-x-3 pt-4">
              <Button variant="primary" size="md" className="flex-1">
                Confirmar Agendamento
              </Button>
              <Button variant="outline" size="md">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldenButtonExample;