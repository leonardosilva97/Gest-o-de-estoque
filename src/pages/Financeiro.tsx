import React, { useState } from 'react';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ErrorIcon from '@mui/icons-material/Error';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import EditIcon from '@mui/icons-material/Edit';
import SendIcon from '@mui/icons-material/Send';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import MoneyIcon from '@mui/icons-material/Money';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import BusinessIcon from '@mui/icons-material/Business';
import { Card, CardHeader, CardContent, Button, Input, Select, Modal } from '../components/ui';
import type { Payment, FinancialReport, PaymentMethod, PaymentStatus } from '../types';

const Financeiro: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pagamentos' | 'relatorios'>('pagamentos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [installments, setInstallments] = useState(1);
  const [totalAmount, setTotalAmount] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState('mes');
  const [searchTerm, setSearchTerm] = useState('');
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: '1',
      patientId: '1',
      amount: 850.00,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
      dueDate: new Date('2024-01-15'),
      status: 'paid',
      method: 'credit_card',
      description: 'Consulta + Toxina Botulínica',
      appointmentId: 'apt1',
      paidAt: new Date('2024-01-15')
    },
    {
      id: '2',
      patientId: '2',
      amount: 1200.00,
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10'),
      dueDate: new Date('2024-01-10'),
      status: 'paid',
      method: 'pix',
      description: 'Preenchimento Facial',
      appointmentId: 'apt2',
      paidAt: new Date('2024-01-10')
    },
    {
      id: '3',
      patientId: '3',
      amount: 650.00,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-20'),
      dueDate: new Date('2024-01-25'),
      status: 'pending',
      method: 'bank_transfer',
      description: 'Limpeza de Pele + Hidratação',
      appointmentId: 'apt3'
    },
    {
      id: '4',
      patientId: '1',
      amount: 400.00,
      createdAt: new Date('2024-01-22'),
      updatedAt: new Date('2024-01-22'),
      dueDate: new Date('2024-01-20'),
      status: 'pending',
      method: 'credit_card',
      description: 'Retorno - Aplicação complementar',
      appointmentId: 'apt4'
    }
  ]);

  // Dados mockados de pacientes para exibição
  const patients = [
    { id: '1', name: 'Maria Silva Santos' },
    { id: '2', name: 'João Santos Oliveira' },
    { id: '3', name: 'Ana Costa Lima' }
  ];

  // Função para obter nome do paciente
  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient?.name || 'Paciente não encontrado';
  };

  // Funções para gerenciar pagamentos
  const handleMarkAsPaid = (paymentId: string) => {
    setPayments(prevPayments =>
      prevPayments.map(payment =>
        payment.id === paymentId
          ? { ...payment, status: 'paid' as const, paidAt: new Date() }
          : payment
      )
    );
  };

  const handleEditPayment = (payment: Payment) => {
    setEditingPayment(payment);
    setSelectedPaymentMethod(payment.method);
    setTotalAmount(payment.amount);
    setIsEditModalOpen(true);
  };

  const handleSendReminder = (paymentId: string) => {
    // Implementar envio de cobrança
    console.log('Enviando cobrança para pagamento:', paymentId);
    alert('Cobrança enviada com sucesso!');
  };

  const handleNewPayment = (formData: any) => {
    const newPayment: Payment = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      amount: parseFloat(formData.amount),
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date(formData.dueDate),
      status: formData.method === 'credit_card' ? 'paid' : 'pending',
      method: formData.method,
      description: formData.description,
      appointmentId: `apt${Date.now()}`,
      paidAt: formData.method === 'credit_card' ? new Date() : undefined
    };

    setPayments(prevPayments => [...prevPayments, newPayment]);
    setIsModalOpen(false);
  };

  const paidPayments = payments.filter(p => p.status === 'paid');
  const pendingPayments = payments.filter(p => p.status === 'pending');
  
  const totalPaid = paidPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalPending = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalOverdue = payments.filter(p => {
    if (!p.dueDate) return false;
    return p.status === 'pending' && new Date(p.dueDate) < new Date();
  }).reduce((sum, p) => sum + p.amount, 0);
  
  // Calcular total de receita incluindo todos os pagamentos (pagos e pendentes)
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  
  const paymentMethodsData = payments.reduce((acc, payment) => {
    const existing = acc.find(item => item.method === payment.method);
    if (existing) {
      existing.amount += payment.amount;
      existing.count += 1;
    } else {
      acc.push({ method: payment.method, amount: payment.amount, count: 1 });
    }
    return acc;
  }, [] as { method: PaymentMethod; amount: number; count: number; }[]);

  const financialReport: FinancialReport = {
      period: {
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        end: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
      },
      totalRevenue: totalRevenue,
      totalAppointments: payments.length || 1, // Evitar divisão por zero
      averageTicket: totalRevenue > 0 ? totalRevenue / (payments.length || 1) : 0,
      paymentMethods: paymentMethodsData,
      dailyRevenue: []
    };

  // Formatar período para exibição
  const periodText = `${financialReport.period.start.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}`;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Pago';
      case 'pending': return 'Pendente';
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
    getPatientName(payment.patientId).toLowerCase().includes(searchTerm.toLowerCase()) ||
    (payment.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Função para salvar edição do pagamento
  const handleSaveEditPayment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingPayment) return;

    const formData = new FormData(event.currentTarget);
    const updatedPayment: Payment = {
      ...editingPayment,
      patientId: formData.get('patientId') as string,
      amount: parseFloat(formData.get('amount') as string),
      dueDate: new Date(formData.get('dueDate') as string),
      method: formData.get('method') as PaymentMethod,
      description: formData.get('description') as string,
      updatedAt: new Date()
    };

    setPayments(prevPayments =>
      prevPayments.map(payment =>
        payment.id === editingPayment.id ? updatedPayment : payment
      )
    );

    setIsEditModalOpen(false);
    setEditingPayment(null);
    setSelectedPaymentMethod('');
    setTotalAmount(0);
  };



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
                  R$ {totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-gray-600">{((totalPaid / financialReport.totalRevenue) * 100).toFixed(1)}% do total</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pendente</p>
                <p className="text-2xl font-bold text-yellow-600">
                  R$ {totalPending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Método</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{getPatientName(payment.patientId)}</div>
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
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleMarkAsPaid(payment.id)}
                              >
                                Marcar como Pago
                              </Button>
                            )}
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleEditPayment(payment)}
                            >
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
              <CardHeader title="Métodos de Pagamento" subtitle={periodText} />
              <CardContent>
                <div className="space-y-4">
                  {paymentMethodsData.map((methodData) => {
                    const percentage = (methodData.amount / financialReport.totalRevenue) * 100;
                    return (
                      <div key={methodData.method} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-brand-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">{getMethodText(methodData.method)}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            R$ {methodData.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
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
              <CardHeader title="Estatísticas Gerais" subtitle={periodText} />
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
                      {((totalPaid / financialReport.totalRevenue) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Inadimplência</span>
                    <span className="font-medium text-red-600">
                      {((totalOverdue / financialReport.totalRevenue) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Modal Novo Pagamento */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Novo Pagamento"
        size="lg"
      >
        <form 
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const data = {
              patientId: formData.get('patientId') as string,
              amount: formData.get('amount') as string,
              dueDate: formData.get('dueDate') as string,
              method: formData.get('method') as string,
              description: formData.get('description') as string
            };
            handleNewPayment(data);
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Paciente"
              name="patientId"
              required
              options={patients.map(patient => ({
                value: patient.id,
                label: patient.name
              }))}
            />
            <Input
              label="Valor"
              name="amount"
              type="number"
              placeholder="0,00"
              step="0.01"
              required
              onChange={(e) => {
                const value = parseFloat(e.target.value) || 0;
                setTotalAmount(value);
                const installmentValueInput = document.querySelector('input[name="installmentValue"]') as HTMLInputElement;
                if (installmentValueInput) {
                  installmentValueInput.value = `R$ ${(value / installments).toFixed(2)}`;
                }
              }}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Data de Vencimento"
              name="dueDate"
              type="date"
              required
            />
            <Select
              label="Método de Pagamento"
              name="method"
              required
              onChange={(e) => {
                setSelectedPaymentMethod(e.target.value);
                const installmentDiv = document.getElementById('installment-section');
                if (installmentDiv) {
                  installmentDiv.style.display = e.target.value === 'credit_card' ? 'block' : 'none';
                }
              }}
              options={[
                { value: 'credit_card', label: 'Cartão de Crédito' },
                { value: 'pix', label: 'PIX' },
                { value: 'bank_transfer', label: 'Transferência Bancária' },
                { value: 'cash', label: 'Dinheiro' }
              ]}
            />
          </div>
          
          {/* Seção de Parcelamento para Cartão de Crédito */}
          {selectedPaymentMethod === 'credit_card' && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="text-sm font-medium text-blue-900 mb-3">Parcelamento</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Número de Parcelas"
                  name="installments"
                  options={[
                    { value: '1', label: '1x sem juros' },
                    { value: '2', label: '2x sem juros' },
                    { value: '3', label: '3x sem juros' },
                    { value: '4', label: '4x sem juros' },
                    { value: '5', label: '5x sem juros' },
                    { value: '6', label: '6x sem juros' }
                  ]}
                  onChange={(e) => {
                    const installmentCount = parseInt(e.target.value) || 1;
                    setInstallments(installmentCount);
                    const installmentValueInput = document.querySelector('input[name="installmentValue"]') as HTMLInputElement;
                    if (installmentValueInput) {
                      installmentValueInput.value = `R$ ${(totalAmount / installmentCount).toFixed(2)}`;
                    }
                  }}
                />
                <Input
                  label="Valor da Parcela"
                  name="installmentValue"
                  type="text"
                  readOnly
                  placeholder="R$ 0,00"
                />
              </div>
              <p className="text-xs text-blue-700 mt-2">
                O valor será dividido igualmente entre as parcelas selecionadas.
              </p>
            </div>
          )}
          
          <Input
            label="Descrição"
            name="description"
            placeholder="Descrição do serviço ou procedimento"
            required
          />
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <CreditCardIcon className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Pagamento com Cartão</span>
              </div>
              <p className="text-xs text-blue-600 mt-1">
                Pagamentos com cartão de crédito são automaticamente marcados como "Pago" 
                (processamento na maquineta)
              </p>
            </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Cadastrar Pagamento
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal de Edição de Pagamento */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingPayment(null);
          setSelectedPaymentMethod('');
          setTotalAmount(0);
        }}
        title="Editar Pagamento"
      >
        <form onSubmit={handleSaveEditPayment} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Paciente"
              name="patientId"
              required
              value={editingPayment?.patientId || ''}
              options={patients.map(patient => ({
                value: patient.id,
                label: patient.name
              }))}
            />
            <Input
              label="Valor"
              name="amount"
              type="number"
              placeholder="0,00"
              step="0.01"
              required
              defaultValue={editingPayment?.amount.toString() || ''}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Data de Vencimento"
              name="dueDate"
              type="date"
              required
              defaultValue={editingPayment?.dueDate ? editingPayment.dueDate.toISOString().split('T')[0] : ''}
            />
            <Select
              label="Método de Pagamento"
              name="method"
              required
              value={selectedPaymentMethod}
              onChange={(e) => setSelectedPaymentMethod(e.target.value)}
              options={[
                { value: '', label: 'Selecione um método' },
                { value: 'cash', label: 'Dinheiro' },
                { value: 'credit_card', label: 'Cartão de Crédito' },
                { value: 'debit_card', label: 'Cartão de Débito' },
                { value: 'pix', label: 'PIX' },
                { value: 'bank_transfer', label: 'Transferência Bancária' }
              ]}
            />
          </div>

          <Input
            label="Descrição"
            name="description"
            placeholder="Descrição do serviço ou procedimento"
            defaultValue={editingPayment?.description || ''}
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              variant="outline" 
              type="button" 
              onClick={() => {
                setIsEditModalOpen(false);
                setEditingPayment(null);
                setSelectedPaymentMethod('');
                setTotalAmount(0);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit">
              Salvar Alterações
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Financeiro;