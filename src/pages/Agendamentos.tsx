import React, { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input, Modal } from '../components/ui';
import type { AppointmentFormData } from '../types/index';

const Agendamentos: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Dados mockados
  const appointments = [
    {
      id: '1',
      time: '09:00',
      duration: 60,
      patient: 'Maria Silva',
      service: 'Consulta Dermatológica',
      professional: 'Dr. João',
      status: 'scheduled' as const,
      phone: '(11) 99999-9999',
    },
    {
      id: '2',
      time: '10:30',
      duration: 30,
      patient: 'João Santos',
      service: 'Retorno',
      professional: 'Dr. João',
      status: 'completed' as const,
      phone: '(11) 88888-8888',
    },
    {
      id: '3',
      time: '14:00',
      duration: 90,
      patient: 'Ana Costa',
      service: 'Procedimento Estético',
      professional: 'Dra. Maria',
      status: 'scheduled' as const,
      phone: '(11) 77777-7777',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-brand-100 text-brand-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Agendado';
      case 'completed': return 'Concluído';
      case 'cancelled': return 'Cancelado';
      default: return 'Desconhecido';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agendamentos</h1>
          <p className="text-gray-600 mt-1">
            Gerencie a agenda da clínica
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Novo Agendamento
        </Button>
      </div>

      {/* Filtros e Visualização */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Input
                type="date"
                value={selectedDate.toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(new Date(e.target.value))}
                className="w-auto"
              />
              <div className="flex bg-gray-100 rounded-lg p-1">
                {(['day', 'week', 'month'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                      viewMode === mode
                        ? 'bg-white text-brand-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {mode === 'day' ? 'Dia' : mode === 'week' ? 'Semana' : 'Mês'}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Input
                placeholder="Buscar paciente..."
                className="w-64"
                leftIcon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Agenda */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader title={`Agenda - ${selectedDate.toLocaleDateString('pt-BR')}`} />
            <CardContent>
              <div className="space-y-2">
                {/* Horários */}
                {Array.from({ length: 10 }, (_, i) => {
                  const hour = 8 + i;
                  const timeSlot = `${hour.toString().padStart(2, '0')}:00`;
                  const appointment = appointments.find(apt => apt.time === timeSlot);
                  
                  return (
                    <div key={timeSlot} className="flex items-start border-b border-gray-100 pb-2">
                      <div className="w-16 text-sm text-gray-500 font-medium pt-2">
                        {timeSlot}
                      </div>
                      <div className="flex-1 ml-4">
                        {appointment ? (
                          <div 
                            className="border-0 rounded-lg p-3"
                            style={{
                              background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium text-white">{appointment.patient}</h4>
                                <p className="text-sm text-white/90">{appointment.service}</p>
                                <p className="text-xs text-white/80 mt-1">
                                  {appointment.professional} • {appointment.duration}min • {appointment.phone}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                  getStatusColor(appointment.status)
                                }`}>
                                  {getStatusText(appointment.status)}
                                </span>
                                <div className="flex space-x-1">
                                  <button className="p-1 text-white/70 hover:text-white">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                  </button>
                                  <button className="p-1 text-gray-400 hover:text-red-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="h-12 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:border-brand-300 hover:text-brand-500 cursor-pointer transition-colors">
                            <span className="text-sm">Horário disponível</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Resumo do Dia */}
          <Card>
            <CardHeader title="Resumo do Dia" />
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total</span>
                  <span className="font-medium">{appointments.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Concluídos</span>
                  <span className="font-medium text-green-600">
                    {appointments.filter(a => a.status === 'completed').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Agendados</span>
                  <span className="font-medium text-brand-600">
                    {appointments.filter(a => a.status === 'scheduled').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cancelados</span>
                  <span className="font-medium text-red-600">
                    {appointments.filter(a => a.status === 'cancelled').length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ações Rápidas */}
          <Card>
            <CardHeader title="Ações Rápidas" />
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Bloquear Horário
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Ver Semana
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Imprimir Agenda
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal Novo Agendamento */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Novo Agendamento"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Paciente" placeholder="Selecione o paciente" />
            <Input label="Profissional" placeholder="Selecione o profissional" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input label="Data" type="date" />
            <Input label="Horário Início" type="time" />
            <Input label="Horário Fim" type="time" />
          </div>
          <Input label="Serviço" placeholder="Tipo de atendimento" />
          <Input label="Observações" placeholder="Observações adicionais (opcional)" />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Agendar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Agendamentos;