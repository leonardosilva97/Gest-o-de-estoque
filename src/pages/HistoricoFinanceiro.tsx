import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent, Button, Input, Modal } from '../components/ui';

interface Payment {
  id: string;
  patientId: string;
  amount: number;
  paymentMethod: 'cartao_credito' | 'cartao_debito' | 'pix' | 'dinheiro' | 'transferencia';
  status: 'pago' | 'pendente' | 'atrasado' | 'cancelado';
  dueDate: Date;
  paymentDate?: Date;
  description: string;
  installment?: {
    current: number;
    total: number;
  };
}

interface Plan {
  id: string;
  patientId: string;
  name: string;
  description: string;
  totalValue: number;
  installments: number;
  startDate: Date;
  endDate: Date;
  status: 'ativo' | 'concluido' | 'cancelado';
  paymentMethod: string;
}

const HistoricoFinanceiro: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [selectedPatientName, setSelectedPatientName] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'pagamentos' | 'planos' | 'resumo'>('resumo');
  const [filterStatus, setFilterStatus] = useState<string>('todos');
  const [filterMethod, setFilterMethod] = useState<string>('todos');

  // Capturar dados da URL
  useEffect(() => {
    if (id) {
      setSelectedPatientId(id);
      // Aqui você pode buscar o nome do paciente baseado no ID
      // Por enquanto, vamos usar um nome genérico
      setSelectedPatientName('Paciente Selecionado');
    }
  }, [id]);

  // Dados mockados de pagamentos
  const payments: Payment[] = [
    {
      id: '1',
      patientId: '1',
      amount: 800.00,
      paymentMethod: 'cartao_credito',
      status: 'pago',
      dueDate: new Date('2024-01-15'),
      paymentDate: new Date('2024-01-15'),
      description: 'Aplicação de Botox - Consulta',
      installment: { current: 1, total: 3 }
    },
    {
      id: '2',
      patientId: '1',
      amount: 800.00,
      paymentMethod: 'cartao_credito',
      status: 'pago',
      dueDate: new Date('2024-02-15'),
      paymentDate: new Date('2024-02-14'),
      description: 'Aplicação de Botox - Parcela 2/3',
      installment: { current: 2, total: 3 }
    },
    {
      id: '3',
      patientId: '1',
      amount: 800.00,
      paymentMethod: 'cartao_credito',
      status: 'pendente',
      dueDate: new Date('2024-03-15'),
      description: 'Aplicação de Botox - Parcela 3/3',
      installment: { current: 3, total: 3 }
    },
    {
      id: '4',
      patientId: '1',
      amount: 1200.00,
      paymentMethod: 'pix',
      status: 'pago',
      dueDate: new Date('2024-02-20'),
      paymentDate: new Date('2024-02-20'),
      description: 'Preenchimento com Ácido Hialurônico'
    },
    {
      id: '5',
      patientId: '1',
      amount: 450.00,
      paymentMethod: 'dinheiro',
      status: 'atrasado',
      dueDate: new Date('2024-02-28'),
      description: 'Limpeza de Pele Profunda'
    },
    {
      id: '6',
      patientId: '1',
      amount: 350.00,
      paymentMethod: 'cartao_debito',
      status: 'pago',
      dueDate: new Date('2024-01-10'),
      paymentDate: new Date('2024-01-10'),
      description: 'Hidratação Facial'
    },
    {
      id: '7',
      patientId: '1',
      amount: 2500.00,
      paymentMethod: 'transferencia',
      status: 'pago',
      dueDate: new Date('2023-12-15'),
      paymentDate: new Date('2023-12-15'),
      description: 'Harmonização Facial Completa'
    },
    {
      id: '8',
      patientId: '1',
      amount: 600.00,
      paymentMethod: 'pix',
      status: 'atrasado',
      dueDate: new Date('2024-02-05'),
      description: 'Peeling Químico - Vencido há 15 dias'
    },
    {
      id: '9',
      patientId: '1',
      amount: 900.00,
      paymentMethod: 'cartao_credito',
      status: 'cancelado',
      dueDate: new Date('2024-01-25'),
      description: 'Tratamento Laser - Cancelado pelo cliente',
      installment: { current: 1, total: 2 }
    },
    {
      id: '10',
      patientId: '1',
      amount: 1500.00,
      paymentMethod: 'pix',
      status: 'pendente',
      dueDate: new Date('2024-03-20'),
      description: 'Microagulhamento + Vitamina C'
    }
  ];

  // Dados mockados de planos
  const plans: Plan[] = [
    {
      id: '1',
      patientId: '1',
      name: 'Plano Rejuvenescimento Premium',
      description: 'Pacote completo com 6 sessões de tratamentos faciais incluindo botox, preenchimento e limpeza de pele',
      totalValue: 4800.00,
      installments: 6,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-06-30'),
      status: 'ativo',
      paymentMethod: 'Cartão de Crédito'
    },
    {
      id: '2',
      patientId: '1',
      name: 'Plano Manutenção Mensal',
      description: 'Limpeza de pele mensal + hidratação profunda com produtos premium',
      totalValue: 1800.00,
      installments: 12,
      startDate: new Date('2023-12-01'),
      endDate: new Date('2024-11-30'),
      status: 'ativo',
      paymentMethod: 'PIX'
    },
    {
      id: '3',
      patientId: '1',
      name: 'Plano Harmonização Facial',
      description: 'Tratamento completo de harmonização facial com 4 sessões de aplicação',
      totalValue: 8000.00,
      installments: 8,
      startDate: new Date('2023-10-01'),
      endDate: new Date('2024-05-31'),
      status: 'concluido',
      paymentMethod: 'Transferência Bancária'
    },
    {
      id: '4',
      patientId: '1',
      name: 'Plano Tratamento Corporal',
      description: 'Pacote de tratamentos corporais incluindo drenagem linfática e radiofrequência',
      totalValue: 3200.00,
      installments: 10,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-11-30'),
      status: 'ativo',
      paymentMethod: 'Cartão de Crédito'
    },
    {
      id: '5',
      patientId: '1',
      name: 'Plano Laser Hair Removal',
      description: 'Depilação a laser completa - 12 sessões para remoção definitiva',
      totalValue: 2400.00,
      installments: 6,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-12-15'),
      status: 'ativo',
      paymentMethod: 'PIX'
    }
  ];

  // Filtrar pagamentos
  const filteredPayments = payments.filter(payment => {
    if (filterStatus !== 'todos' && payment.status !== filterStatus) return false;
    if (filterMethod !== 'todos' && payment.paymentMethod !== filterMethod) return false;
    return payment.patientId === selectedPatientId;
  });

  // Filtrar planos
  const filteredPlans = plans.filter(plan => plan.patientId === selectedPatientId);

  // Calcular resumo financeiro
  const totalPago = payments
    .filter(p => p.patientId === selectedPatientId && p.status === 'pago')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPendente = payments
    .filter(p => p.patientId === selectedPatientId && p.status === 'pendente')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalAtrasado = payments
    .filter(p => p.patientId === selectedPatientId && p.status === 'atrasado')
    .reduce((sum, p) => sum + p.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pago': return 'text-green-600 bg-green-100';
      case 'pendente': return 'text-yellow-600 bg-yellow-100';
      case 'atrasado': return 'text-red-600 bg-red-100';
      case 'cancelado': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'cartao_credito': return 'Cartão de Crédito';
      case 'cartao_debito': return 'Cartão de Débito';
      case 'pix': return 'PIX';
      case 'dinheiro': return 'Dinheiro';
      case 'transferencia': return 'Transferência';
      default: return method;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR').format(date);
  };

  if (!selectedPatientId) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">
            Nenhum paciente selecionado
          </h2>
          <p className="text-neutral-600 mb-4">
            Selecione um paciente para visualizar o histórico financeiro
          </p>
          <Button onClick={() => navigate('/pacientes')}>
            Ir para Pacientes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => navigate('/pacientes')}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">
              Histórico Financeiro - {selectedPatientName}
            </h1>
            <p className="text-neutral-600 mt-1">
              Pagamentos, planos e informações financeiras completas
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('resumo')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'resumo'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
            }`}
          >
            Resumo Financeiro
          </button>
          <button
            onClick={() => setActiveTab('pagamentos')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pagamentos'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
            }`}
          >
            Histórico de Pagamentos
          </button>
          <button
            onClick={() => setActiveTab('planos')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'planos'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
            }`}
          >
            Planos Assinados
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'resumo' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cards de Resumo */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-neutral-600">Total Pago</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPago)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-neutral-600">Pendente</p>
                  <p className="text-2xl font-bold text-yellow-600">{formatCurrency(totalPendente)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-neutral-600">Em Atraso</p>
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(totalAtrasado)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Planos Ativos */}
          <div className="md:col-span-3">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Planos Ativos</h3>
              </CardHeader>
              <CardContent>
                {filteredPlans.filter(plan => plan.status === 'ativo').length === 0 ? (
                  <p className="text-neutral-500 text-center py-4">Nenhum plano ativo</p>
                ) : (
                  <div className="space-y-4">
                    {filteredPlans.filter(plan => plan.status === 'ativo').map(plan => (
                      <div key={plan.id} className="border border-neutral-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-neutral-900">{plan.name}</h4>
                            <p className="text-neutral-600 text-sm">{plan.description}</p>
                            <p className="text-sm text-neutral-500 mt-1">
                              {formatDate(plan.startDate)} - {formatDate(plan.endDate)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg">{formatCurrency(plan.totalValue)}</p>
                            <p className="text-sm text-neutral-600">{plan.installments}x de {formatCurrency(plan.totalValue / plan.installments)}</p>
                            <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-600">
                              Ativo
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'pagamentos' && (
        <div className="space-y-6">
          {/* Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Status</label>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="todos">Todos</option>
                    <option value="pago">Pago</option>
                    <option value="pendente">Pendente</option>
                    <option value="atrasado">Atrasado</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Forma de Pagamento</label>
                  <select
                    value={filterMethod}
                    onChange={(e) => setFilterMethod(e.target.value)}
                    className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="todos">Todas</option>
                    <option value="cartao_credito">Cartão de Crédito</option>
                    <option value="cartao_debito">Cartão de Débito</option>
                    <option value="pix">PIX</option>
                    <option value="dinheiro">Dinheiro</option>
                    <option value="transferencia">Transferência</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lista de Pagamentos */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Histórico de Pagamentos</h3>
            </CardHeader>
            <CardContent>
              {filteredPayments.length === 0 ? (
                <p className="text-neutral-500 text-center py-8">Nenhum pagamento encontrado</p>
              ) : (
                <div className="space-y-4">
                  {filteredPayments.map(payment => (
                    <div key={payment.id} className="border border-neutral-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-semibold text-neutral-900">{payment.description}</h4>
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
                              {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-neutral-500">Valor</p>
                              <p className="font-medium">{formatCurrency(payment.amount)}</p>
                            </div>
                            <div>
                              <p className="text-neutral-500">Vencimento</p>
                              <p className="font-medium">{formatDate(payment.dueDate)}</p>
                            </div>
                            <div>
                              <p className="text-neutral-500">Pagamento</p>
                              <p className="font-medium">
                                {payment.paymentDate ? formatDate(payment.paymentDate) : '-'}
                              </p>
                            </div>
                            <div>
                              <p className="text-neutral-500">Forma de Pagamento</p>
                              <p className="font-medium">{getPaymentMethodLabel(payment.paymentMethod)}</p>
                            </div>
                          </div>
                          {payment.installment && (
                            <div className="mt-2">
                              <p className="text-sm text-neutral-600">
                                Parcela {payment.installment.current} de {payment.installment.total}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'planos' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Planos Assinados</h3>
            </CardHeader>
            <CardContent>
              {filteredPlans.length === 0 ? (
                <p className="text-neutral-500 text-center py-8">Nenhum plano encontrado</p>
              ) : (
                <div className="space-y-6">
                  {filteredPlans.map(plan => (
                    <div key={plan.id} className="border border-neutral-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-semibold text-neutral-900">{plan.name}</h4>
                          <p className="text-neutral-600 mt-1">{plan.description}</p>
                        </div>
                        <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                          plan.status === 'ativo' ? 'bg-green-100 text-green-600' :
                          plan.status === 'concluido' ? 'bg-blue-100 text-blue-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-neutral-500">Valor Total</p>
                          <p className="font-bold text-lg">{formatCurrency(plan.totalValue)}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500">Parcelas</p>
                          <p className="font-medium">{plan.installments}x de {formatCurrency(plan.totalValue / plan.installments)}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500">Período</p>
                          <p className="font-medium">{formatDate(plan.startDate)} - {formatDate(plan.endDate)}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500">Forma de Pagamento</p>
                          <p className="font-medium">{plan.paymentMethod}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default HistoricoFinanceiro;