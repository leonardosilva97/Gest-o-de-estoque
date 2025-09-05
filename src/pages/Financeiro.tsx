import React, { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input, Modal } from '../components/ui';
import type { Payment, FinancialReport } from '../types/index';

const Financeiro: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pagamentos' | 'relatorios' | 'pendencias'>('pagamentos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('mes');
  const [searchTerm, setSearchTerm] = useState('');

  // Dados mockados
  const payments: Payment[] = [
    {
      id: '1',
      patientId: '1',
      patientName: 'Maria Silva Santos',
      amount: 850.00,
      date: new Date('2024-01-15'),
      dueDate: new Date('2024-01-15'),
      status: 'paid',
      method: 'credit_card',
      description: 'Consulta + Toxina Botulínica',
      appointmentId: 'apt1'
    },
    {
      id: '2',
      patientId: '2',
      patientName: 'João Santos Oliveira',
      amount: 1200.00,
      date: new Date('2024-01-10'),
      dueDate: new Date('2024-01-10'),
      status: 'paid',
      method: 'pix',
      description: 'Preenchimento Facial',
      appointmentId: 'apt2'
    },
    {
      id: '3',
      patientId: '3',
      patientName: 'Ana Costa Lima',
      amount: 650.00,
      date: new Date('2024-01-20'),
      dueDate: new Date('2024-01-25'),
      status: 'pending',
      method: 'bank_transfer',
      description: 'Limpeza de Pele + Hidratação',
      appointmentId: 'apt3'
    },
    {
      id: '4',
      patientId: '1',
      patientName: 'Maria Silva Santos',
      amount: 400.00,
      date: new Date('2024-01-22'),
      dueDate: new Date('2024-01-20'),
      status: 'overdue',
      method: 'credit_card',
      description: 'Retorno - Aplicação complementar',
      appointmentId: 'apt4'
    }
  ];

  const financialReport: FinancialReport = {
    period: 'Janeiro 2024',
    totalRevenue: 3100.00,
    totalPaid: 2050.00,
    totalPending: 650.00,
    totalOverdue: 400.00,
    totalAppointments: 15,
    averageTicket: 206.67,
    paymentMethods: {
      credit_card: 1250.00,
      pix: 1200.00,
      bank_transfer: 650.00,
      cash: 0
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Pago';
      case 'pending': return 'Pendente';
      case 'overdue': return 'Vencido';
      default: return 'Desconhecido';
    }
  };

  const getMethodText = (method: string) => {
    switch (method) {
      case 'credit_card': return 'Cartão de Crédito';
      case 'pix': return 'PIX';
      case 'bank_transfer': return 'Transferência';
      case 'cash': return 'Dinheiro';
      default: return 'Outros';
    }
  };

  const filteredPayments = payments.filter(payment =>
    payment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingPayments = payments.filter(p => p.status === 'pending' || p.status === 'overdue');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestão Financeira</h1>
          <p className="text-gray-600 mt-1">
            Controle de pagamentos e relatórios financeiros
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Novo Pagamento
        </Button>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Receita Total</p>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {financialReport.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-green-600">+12.5% vs mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Recebido</p>
                <p className="text-2xl font-bold text-green-600">
                  R$ {financialReport.totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-gray-600">{((financialReport.totalPaid / financialReport.totalRevenue) * 100).toFixed(1)}% do total</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pendente</p>
                <p className="text-2xl font-bold text-yellow-600">
                  R$ {financialReport.totalPending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-gray-600">{pendingPayments.filter(p => p.status === 'pending').length} pagamento(s)</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vencido</p>
                <p className="text-2xl font-bold text-red-600">
                  R$ {financialReport.totalOverdue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-gray-600">{pendingPayments.filter(p => p.status === 'overdue').length} pagamento(s)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('pagamentos')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pagamentos'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pagamentos
          </button>
          <button
            onClick={() => setActiveTab('relatorios')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'relatorios'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Relatórios
          </button>
          <button
            onClick={() => setActiveTab('pendencias')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pendencias'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pendências
          </button>
        </nav>
      </div>

      {/* Conteúdo das Tabs */}
      {activeTab === 'pagamentos' && (
        <div className="space-y-4">
          {/* Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <Input
                  placeholder="Buscar por paciente ou descrição..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-80"
                  leftIcon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  }
                />
                <div className="flex items-center space-x-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
                    <option value="all">Todos os status</option>
                    <option value="paid">Pagos</option>
                    <option value="pending">Pendentes</option>
                    <option value="overdue">Vencidos</option>
                  </select>
                  <Button variant="outline" size="sm">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Exportar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lista de Pagamentos */}
          <Card>
            <CardHeader 
              title="Lista de Pagamentos" 
              subtitle={`${filteredPayments.length} pagamento(s) encontrado(s)`} 
            />
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paciente</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vencimento</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Método</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{payment.patientName}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{payment.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{payment.dueDate.toLocaleDateString('pt-BR')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{getMethodText(payment.method)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            getStatusColor(payment.status)
                          }`}>
                            {getStatusText(payment.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            {payment.status !== 'paid' && (
                              <Button variant="outline" size="sm">
                                Marcar como Pago
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'relatorios' && (
        <div className="space-y-6">
          {/* Filtro de Período */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-neutral-700">Período:</label>
                <select 
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                >
                  <option value="semana">Esta Semana</option>
                  <option value="mes">Este Mês</option>
                  <option value="trimestre">Este Trimestre</option>
                  <option value="ano">Este Ano</option>
                </select>
                <Button variant="outline" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Exportar Relatório
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Métodos de Pagamento */}
            <Card>
              <CardHeader title="Métodos de Pagamento" subtitle={financialReport.period} />
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(financialReport.paymentMethods).map(([method, amount]) => {
                    const percentage = (amount / financialReport.totalRevenue) * 100;
                    return (
                      <div key={method} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-brand-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">{getMethodText(method)}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            R$ {amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </div>
                          <div className="text-xs text-gray-500">{percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Estatísticas Gerais */}
            <Card>
              <CardHeader title="Estatísticas Gerais" subtitle={financialReport.period} />
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total de Consultas</span>
                    <span className="font-medium">{financialReport.totalAppointments}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Ticket Médio</span>
                    <span className="font-medium">
                      R$ {financialReport.averageTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Taxa de Recebimento</span>
                    <span className="font-medium text-green-600">
                      {((financialReport.totalPaid / financialReport.totalRevenue) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Inadimplência</span>
                    <span className="font-medium text-red-600">
                      {((financialReport.totalOverdue / financialReport.totalRevenue) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'pendencias' && (
        <div className="space-y-4">
          <Card>
            <CardHeader 
              title="Pagamentos Pendentes" 
              subtitle={`${pendingPayments.length} pagamento(s) em aberto`} 
            />
            <CardContent className="p-0">
              {pendingPayments.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {pendingPayments.map((payment) => (
                    <div key={payment.id} className="p-6 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${
                            payment.status === 'overdue' ? 'bg-red-500' : 'bg-yellow-500'
                          }`}></div>
                          <div>
                            <h3 className="font-medium text-gray-900">{payment.patientName}</h3>
                            <p className="text-sm text-gray-600">{payment.description}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Vencimento: {payment.dueDate.toLocaleDateString('pt-BR')}
                              {payment.status === 'overdue' && (
                                <span className="text-red-600 ml-2">
                                  (Vencido há {Math.floor((new Date().getTime() - payment.dueDate.getTime()) / (1000 * 60 * 60 * 24))} dias)
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-medium text-gray-900">
                            R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Button variant="outline" size="sm">
                              Enviar Cobrança
                            </Button>
                            <Button size="sm">
                              Marcar como Pago
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600">Nenhum pagamento pendente</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal Novo Pagamento */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Novo Pagamento"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paciente</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
                <option value="">Selecione um paciente</option>
                <option value="1">Maria Silva Santos</option>
                <option value="2">João Santos Oliveira</option>
                <option value="3">Ana Costa Lima</option>
              </select>
            </div>
            <Input label="Valor" type="number" placeholder="0,00" step="0.01" required />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Data de Vencimento" type="date" required />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Método de Pagamento</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
                <option value="credit_card">Cartão de Crédito</option>
                <option value="pix">PIX</option>
                <option value="bank_transfer">Transferência Bancária</option>
                <option value="cash">Dinheiro</option>
              </select>
            </div>
          </div>
          
          <Input label="Descrição" placeholder="Descrição do serviço ou procedimento" required />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Cadastrar Pagamento
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Financeiro;