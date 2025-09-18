import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent, Button, Input, Modal } from '../components/ui';
import type { AppointmentFormData } from '../types/index';

const Agendamentos: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmedAppointments, setConfirmedAppointments] = useState<Set<string>>(new Set());
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [finishedAppointments, setFinishedAppointments] = useState<Set<string>>(new Set());
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<any>(null);
  const [formData, setFormData] = useState({
    patient: '',
    professional: '',
    date: '',
    startTime: '',
    endTime: '',
    service: '',
    notes: ''
  });
  
  // Estados para bloqueio de horários
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockPeriod, setBlockPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [blockedSlots, setBlockedSlots] = useState<{
    day: Set<string>;
    week: Set<string>;
    month: Set<string>;
  }>({
    day: new Set(),
    week: new Set(),
    month: new Set()
  });
  
  // Estados para modal de calendário
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());

  // Dados mockados para os selects
  const mockPatients = [
    { id: '1', name: 'Ana Silva', phone: '(11) 99999-1111' },
    { id: '2', name: 'Carlos Santos', phone: '(11) 99999-2222' },
    { id: '3', name: 'Maria Oliveira', phone: '(11) 99999-3333' },
    { id: '4', name: 'João Costa', phone: '(11) 99999-4444' },
    { id: '5', name: 'Fernanda Lima', phone: '(11) 99999-5555' },
    { id: '6', name: 'Pedro Almeida', phone: '(11) 99999-6666' },
    { id: '7', name: 'Juliana Rocha', phone: '(11) 99999-7777' },
    { id: '8', name: 'Roberto Ferreira', phone: '(11) 99999-8888' }
  ];

  const mockProfessionals = [
    { id: '1', name: 'Dra. Maria Silva', specialty: 'Dermatologista' },
    { id: '2', name: 'Dr. João Santos', specialty: 'Cirurgião Plástico' },
    { id: '3', name: 'Dra. Ana Costa', specialty: 'Esteticista' },
    { id: '4', name: 'Dr. Carlos Lima', specialty: 'Dermatologista' },
    { id: '5', name: 'Dra. Fernanda Rocha', specialty: 'Fisioterapeuta Dermato-Funcional' }
  ];

  const mockServices = [
    { id: '1', name: 'Limpeza de Pele', duration: 60, price: 120.00 },
    { id: '2', name: 'Peeling Químico', duration: 90, price: 200.00 },
    { id: '3', name: 'Botox', duration: 30, price: 800.00 },
    { id: '4', name: 'Preenchimento', duration: 45, price: 600.00 },
    { id: '5', name: 'Microagulhamento', duration: 75, price: 180.00 },
    { id: '6', name: 'Radiofrequência', duration: 60, price: 150.00 },
    { id: '7', name: 'Criolipólise', duration: 120, price: 400.00 },
    { id: '8', name: 'Massagem Modeladora', duration: 90, price: 100.00 },
    { id: '9', name: 'Drenagem Linfática', duration: 60, price: 80.00 },
    { id: '10', name: 'Hidrafacial', duration: 75, price: 250.00 }
  ];

  // Effect para preencher formulário quando editando
  useEffect(() => {
    if (isEditMode && editingAppointment) {
      const endTime = new Date();
      endTime.setHours(parseInt(editingAppointment.time.split(':')[0]));
      endTime.setMinutes(parseInt(editingAppointment.time.split(':')[1]) + editingAppointment.duration);
      
      setFormData({
        patient: editingAppointment.patient,
        professional: editingAppointment.professional,
        date: new Date().toISOString().split('T')[0], // Data atual como exemplo
        startTime: editingAppointment.time,
        endTime: endTime.toTimeString().slice(0, 5),
        service: editingAppointment.service,
        notes: editingAppointment.notes || ''
      });
    } else {
      // Limpar formulário quando não estiver editando
      setFormData({
        patient: '',
        professional: '',
        date: '',
        startTime: '',
        endTime: '',
        service: '',
        notes: ''
      });
    }
  }, [isEditMode, editingAppointment]);

  // Effect removido - a limpeza do formulário agora é feita nos handlers específicos

  // Handler para atualizar campos do formulário
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handler para submit do formulário
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditMode && editingAppointment) {
      // Lógica para salvar edição
      console.log('Salvando edição do agendamento:', editingAppointment.id, formData);
      // Aqui você implementaria a lógica para atualizar o agendamento
    } else {
      // Buscar dados do serviço selecionado para obter duração e preço
      const selectedService = mockServices.find(service => service.name === formData.service);
      const serviceDuration = selectedService ? selectedService.duration : 60;
      const servicePrice = selectedService ? selectedService.price : 0;
      
      // Criar novo agendamento
      const newAppointment = {
        id: Date.now().toString(),
        patient: formData.patient,
        professional: formData.professional,
        time: formData.startTime,
        duration: serviceDuration, // usar duração do serviço selecionado
        service: formData.service,
        status: 'scheduled' as const,
        phone: '(11) 00000-0000', // telefone padrão
        price: servicePrice, // usar preço do serviço selecionado
        notes: formData.notes || '',
        room: 'Sala 1' // sala padrão
      };
      
      // Adicionar à lista de agendamentos
      setAppointments(prev => [...prev, newAppointment]);
      console.log('Novo agendamento criado:', newAppointment);
    }
    
    // Fechar modal e resetar estados
    setIsModalOpen(false);
    setIsEditMode(false);
    setEditingAppointment(null);
  };

  // Handlers para ações
  const handleEditAppointment = (appointmentId: string) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      setEditingAppointment(appointment);
      setIsEditMode(true);
      setIsModalOpen(true);
    }
  };

  const handleConfirmAppointment = (appointmentId: string) => {
    setSelectedAppointmentId(appointmentId);
    setShowConfirmModal(true);
  };

  const handleFinishAppointment = () => {
    if (selectedAppointmentId) {
      setFinishedAppointments(prev => new Set([...prev, selectedAppointmentId]));
      setConfirmedAppointments(prev => new Set([...prev, selectedAppointmentId]));
      setShowConfirmModal(false);
      setSelectedAppointmentId(null);
    }
  };

  const handleCancelModal = () => {
    setShowConfirmModal(false);
    setSelectedAppointmentId(null);
  };

  const handleCancelAppointment = (appointmentId: string) => {
    console.log('Cancelando agendamento:', appointmentId);
    // Aqui você implementaria a lógica de cancelamento
  };

  const handleDeleteAppointment = (appointmentId: string) => {
    setAppointmentToDelete(appointmentId);
    setShowDeleteModal(true);
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setAppointmentToDelete(null);
  };

  const handleEmptySlotClick = (timeSlot: string) => {
    // Verificar se o horário está bloqueado
    if (isTimeSlotBlocked(timeSlot)) {
      alert('Este horário está bloqueado e não pode receber agendamentos.');
      return;
    }
    
    // Preencher formulário com data e horário selecionados
    // Usar formatação local para evitar problemas de fuso horário
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const selectedDateStr = `${year}-${month}-${day}`;
    
    setFormData({
      patient: '',
      professional: '',
      date: selectedDateStr,
      startTime: timeSlot,
      endTime: '',
      service: '',
      notes: ''
    });
    
    // Resetar estados de edição e abrir modal
    setIsEditMode(false);
    setEditingAppointment(null);
    setIsModalOpen(true);
  };

  // Funções para modal de calendário
  const openCalendarModal = () => {
    setIsCalendarModalOpen(true);
  };

  const closeCalendarModal = () => {
    setIsCalendarModalOpen(false);
  };

  // Funções para bloqueio de horários
  const handleBlockTimeSlot = () => {
    if (!selectedTimeSlot) return;
    
    const dateKey = selectedDate.toISOString().split('T')[0];
    const timeKey = `${dateKey}-${selectedTimeSlot}`;
    
    setBlockedSlots(prev => {
      const newBlocked = { ...prev };
      
      if (blockPeriod === 'day') {
        newBlocked.day = new Set([...prev.day, timeKey]);
      } else if (blockPeriod === 'week') {
        // Bloquear o mesmo horário para toda a semana
        const weekStart = new Date(selectedDate);
        weekStart.setDate(selectedDate.getDate() - selectedDate.getDay());
        
        for (let i = 0; i < 7; i++) {
          const dayDate = new Date(weekStart);
          dayDate.setDate(weekStart.getDate() + i);
          const dayKey = `${dayDate.toISOString().split('T')[0]}-${selectedTimeSlot}`;
          newBlocked.week = new Set([...newBlocked.week, dayKey]);
        }
      } else if (blockPeriod === 'month') {
        // Bloquear o mesmo horário para todo o mês
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        for (let day = 1; day <= daysInMonth; day++) {
          const dayDate = new Date(year, month, day);
          const dayKey = `${dayDate.toISOString().split('T')[0]}-${selectedTimeSlot}`;
          newBlocked.month = new Set([...newBlocked.month, dayKey]);
        }
      }
      
      return newBlocked;
    });
    
    // Fechar modal e resetar
    setIsBlockModalOpen(false);
    setSelectedTimeSlot('');
  };
  
  // Função para verificar se um horário está ocupado por um agendamento
  const isTimeSlotOccupied = (timeSlot: string): boolean => {
    const [hour, minute] = timeSlot.split(':').map(Number);
    const slotTime = hour * 60 + minute; // Converter para minutos
    
    return appointments.some(appointment => {
      const [aptHour, aptMinute] = appointment.time.split(':').map(Number);
      const aptStartTime = aptHour * 60 + aptMinute;
      const aptEndTime = aptStartTime + appointment.duration;
      
      // Verificar se o horário está dentro do intervalo do agendamento
      return slotTime >= aptStartTime && slotTime < aptEndTime;
    });
  };

  const isTimeSlotBlocked = (timeSlot: string): boolean => {
    const dateKey = selectedDate.toISOString().split('T')[0];
    const timeKey = `${dateKey}-${timeSlot}`;
    
    return blockedSlots.day.has(timeKey) || 
           blockedSlots.week.has(timeKey) || 
           blockedSlots.month.has(timeKey) ||
           isTimeSlotOccupied(timeSlot); // Adicionar verificação de ocupação
  };
  
  const openBlockModal = () => {
    setIsBlockModalOpen(true);
  };

  // Estado para gerenciar a lista de agendamentos
  const [appointments, setAppointments] = useState([
    // Dados mockados expandidos
    {
      id: '1',
      time: '09:00',
      duration: 60,
      patient: 'Maria Silva',
      service: 'Consulta Dermatológica',
      professional: 'Dr. João',
      status: 'scheduled' as const,
      phone: '(11) 99999-9999',
      price: 150.00,
      notes: 'Primeira consulta - avaliar manchas na face',
      room: 'Sala 1',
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
      price: 80.00,
      notes: 'Retorno pós-procedimento',
      room: 'Sala 1',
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
      price: 300.00,
      notes: 'Aplicação de botox - região frontal',
      room: 'Sala 2',
    },
    {
      id: '4',
      time: '15:30',
      duration: 45,
      patient: 'Carlos Mendes',
      service: 'Limpeza de Pele',
      professional: 'Dra. Ana',
      status: 'scheduled' as const,
      phone: '(11) 66666-6666',
      price: 120.00,
      notes: 'Limpeza profunda com extração',
      room: 'Sala 3',
    },
    {
      id: '5',
      time: '16:30',
      duration: 60,
      patient: 'Fernanda Lima',
      service: 'Peeling Químico',
      professional: 'Dra. Maria',
      status: 'confirmed' as const,
      phone: '(11) 55555-5555',
      price: 200.00,
      notes: 'Peeling superficial - primeira sessão',
      room: 'Sala 2',
    },
  ]);

  // Filtrar agendamentos baseado na busca
  const filteredAppointments = appointments.filter(appointment =>
    appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.professional.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.phone.includes(searchTerm)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-brand-100 text-brand-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'no-show': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Agendado';
      case 'confirmed': return 'Confirmado';
      case 'completed': return 'Concluído';
      case 'cancelled': return 'Cancelado';
      case 'no-show': return 'Faltou';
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
        <Button onClick={() => {
          setIsModalOpen(true);
          setIsEditMode(false);
          setEditingAppointment(null);
          setFormData({
            patient: '',
            professional: '',
            date: '',
            startTime: '',
            endTime: '',
            service: '',
            notes: ''
          });
        }}>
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
                onChange={(e) => {
                  // Criar data local para evitar problemas de fuso horário
                  const [year, month, day] = e.target.value.split('-').map(Number);
                  setSelectedDate(new Date(year, month - 1, day));
                }}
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
              <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hide">
                {/* Horários */}
                {Array.from({ length: 10 }, (_, i) => {
                  const hour = 8 + i;
                  const timeSlot = `${hour.toString().padStart(2, '0')}:00`;
                  const appointment = filteredAppointments.find(apt => apt.time === timeSlot);
                  
                  return (
                    <div key={timeSlot} className="flex items-start border-b border-gray-100 pb-2">
                      <div className="w-16 text-sm text-gray-500 font-medium pt-2">
                        {timeSlot}
                      </div>
                      <div className="flex-1 ml-4">
                        {appointment ? (
                          <div
                            className="border-0 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300"
                            style={{
                              background: finishedAppointments.has(appointment.id)
                                ? 'linear-gradient(135deg, #86efac 0%, #16a34a 100%)'
                                : confirmedAppointments.has(appointment.id) 
                                ? 'linear-gradient(135deg, #93c5fd 0%, #3b82f6 100%)'
                                : 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
                            }}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-semibold text-white">{appointment.patient}</h4>
                                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                    finishedAppointments.has(appointment.id) 
                                      ? 'bg-green-100 text-green-800'
                                      : confirmedAppointments.has(appointment.id)
                                      ? 'bg-blue-100 text-blue-800'
                                      : getStatusColor(appointment.status)
                                  }`}>
                                    {finishedAppointments.has(appointment.id) 
                                      ? 'Finalizado'
                                      : confirmedAppointments.has(appointment.id)
                                      ? 'Confirmado'
                                      : getStatusText(appointment.status)
                                    }
                                  </span>
                                </div>
                                <p className="text-sm text-white/90 font-medium mb-1">{appointment.service}</p>
                                <div className="grid grid-cols-2 gap-2 text-xs text-white/80">
                                  <div className="flex items-center">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    {appointment.professional}
                                  </div>
                                  <div className="flex items-center">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {appointment.duration}min
                                  </div>
                                  <div className="flex items-center">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    {appointment.phone}
                                  </div>
                                  <div className="flex items-center">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {appointment.room}
                                  </div>
                                </div>
                                {appointment.notes && (
                                  <p className="text-xs text-white/70 mt-2 italic">
                                    "{appointment.notes}"
                                  </p>
                                )}
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-sm font-semibold text-white">
                                    R$ {appointment.price.toFixed(2)}
                                  </span>
                                </div>
                              </div>
                              <div className="flex flex-col space-y-1 ml-4">
                                <button
                                  onClick={() => handleEditAppointment(appointment.id)}
                                  className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                                  title="Editar"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => handleConfirmAppointment(appointment.id)}
                                  className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                                  title="Confirmar"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => handleDeleteAppointment(appointment.id)}
                                  className="p-2 text-white/70 hover:text-red-400 hover:bg-white/10 rounded-lg transition-colors"
                                  title="Excluir"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : isTimeSlotBlocked(timeSlot) ? (
                          <div className="h-12 border-2 border-red-200 bg-red-50 rounded-lg flex items-center justify-center text-red-500">
                            <div className="flex items-center">
                              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 008.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
                              </svg>
                              <span className="text-sm font-medium">
                                {isTimeSlotOccupied(timeSlot) ? 'Horário ocupado' : 'Horário bloqueado'}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div 
                            className="h-12 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:border-brand-300 hover:text-brand-500 cursor-pointer transition-colors"
                            onClick={() => handleEmptySlotClick(timeSlot)}
                          >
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
        <div className="space-y-4 max-h-screen overflow-y-auto scrollbar-hide">
          {/* Resumo do Dia */}
          <Card>
            <CardHeader title="Resumo do Dia" />
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total</span>
                  <span className="font-medium">{filteredAppointments.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Concluídos</span>
                  <span className="font-medium text-green-600">
                    {filteredAppointments.filter(a => a.status === 'completed').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Confirmados</span>
                  <span className="font-medium text-brand-600">
                    {filteredAppointments.filter(a => a.status === 'confirmed').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Agendados</span>
                  <span className="font-medium text-blue-600">
                    {filteredAppointments.filter(a => a.status === 'scheduled').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cancelados</span>
                  <span className="font-medium text-red-600">
                    0
                  </span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Receita Prevista</span>
                  <span className="font-semibold text-green-600">
                    R$ {filteredAppointments.reduce((total, apt) => total + apt.price, 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Tempo Total</span>
                  <span className="font-medium">
                    {filteredAppointments.reduce((total, apt) => total + apt.duration, 0)}min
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
                <Button variant="outline" size="sm" className="w-full justify-start" onClick={openBlockModal}>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Bloquear Horário
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" onClick={openCalendarModal}>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5" />
                  </svg>
                  Calendário
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Enviar Lembretes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal de Confirmação */}
      <Modal
        isOpen={showConfirmModal}
        onClose={handleCancelModal}
        title="Confirmar Finalização"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Finalizar Agendamento</h3>
              <p className="text-sm text-gray-600">
                Tem certeza que deseja finalizar este agendamento? Esta ação mudará o status para "Finalizado".
              </p>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={handleCancelModal}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleFinishAppointment}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Sim, Finalizar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal de Confirmação de Exclusão */}
      <Modal
        isOpen={showDeleteModal}
        onClose={handleCancelDelete}
        title="Confirmar Exclusão"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Excluir Agendamento</h3>
              <p className="text-sm text-gray-600">
                Tem certeza que deseja excluir este agendamento? Esta ação não pode ser desfeita.
              </p>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={handleCancelDelete}
            >
              Cancelar
            </Button>
            <Button
               onClick={() => {
                 if (appointmentToDelete) {
                   // Remove o agendamento da lista
                   setAppointments(prev => prev.filter(apt => apt.id !== appointmentToDelete));
                   // Remove das listas de confirmados e finalizados se existir
                   setConfirmedAppointments(prev => {
                     const newSet = new Set(prev);
                     newSet.delete(appointmentToDelete);
                     return newSet;
                   });
                   setFinishedAppointments(prev => {
                     const newSet = new Set(prev);
                     newSet.delete(appointmentToDelete);
                     return newSet;
                   });
                   setShowDeleteModal(false);
                   setAppointmentToDelete(null);
                 }
               }}
               className="bg-red-600 hover:bg-red-700 text-white"
             >
               Sim, Excluir
             </Button>
          </div>
        </div>
      </Modal>

      {/* Modal Novo Agendamento */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setIsEditMode(false);
          setEditingAppointment(null);
        }}
        title={isEditMode ? "Editar Agendamento" : "Novo Agendamento"}
        size="lg"
      >
        <form className="space-y-4" onSubmit={handleFormSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paciente
              </label>
              <select 
                value={formData.patient}
                onChange={(e) => handleInputChange('patient', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Selecione o paciente</option>
                {mockPatients.map(patient => (
                  <option key={patient.id} value={patient.name}>
                    {patient.name} - {patient.phone}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profissional
              </label>
              <select 
                value={formData.professional}
                onChange={(e) => handleInputChange('professional', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Selecione o profissional</option>
                {mockProfessionals.map(professional => (
                  <option key={professional.id} value={professional.name}>
                    {professional.name} - {professional.specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input 
              label="Data" 
              type="date" 
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
            />
            <Input 
              label="Horário Início" 
              type="time" 
              value={formData.startTime}
              onChange={(e) => handleInputChange('startTime', e.target.value)}
            />
            <Input 
              label="Horário Fim" 
              type="time" 
              value={formData.endTime}
              onChange={(e) => handleInputChange('endTime', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Serviço
            </label>
            <select 
              value={formData.service}
              onChange={(e) => {
                handleInputChange('service', e.target.value);
                // Atualizar automaticamente o horário de fim baseado na duração do serviço
                const selectedService = mockServices.find(service => service.name === e.target.value);
                if (selectedService && formData.startTime) {
                  const startTime = new Date(`2000-01-01T${formData.startTime}:00`);
                  const endTime = new Date(startTime.getTime() + selectedService.duration * 60000);
                  const endTimeString = endTime.toTimeString().slice(0, 5);
                  handleInputChange('endTime', endTimeString);
                }
              }}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Selecione o serviço</option>
              {mockServices.map(service => (
                <option key={service.id} value={service.name}>
                  {service.name} - {service.duration}min - R$ {service.price.toFixed(2)}
                </option>
              ))}
            </select>
          </div>
          <Input 
            label="Observações" 
            placeholder="Observações adicionais (opcional)" 
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              {isEditMode ? "Salvar Alterações" : "Agendar"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Bloqueio de Horários */}
      <Modal
        isOpen={isBlockModalOpen}
        onClose={() => {
          setIsBlockModalOpen(false);
          setSelectedTimeSlot('');
        }}
        title="Bloquear Horário"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Período de Bloqueio
            </label>
            <select 
              value={blockPeriod} 
              onChange={(e) => setBlockPeriod(e.target.value as 'day' | 'week' | 'month')}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="day">Apenas este dia</option>
              <option value="week">Toda a semana</option>
              <option value="month">Todo o mês</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Horário para Bloquear
            </label>
            <select 
              value={selectedTimeSlot} 
              onChange={(e) => setSelectedTimeSlot(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Selecione um horário</option>
              {Array.from({ length: 10 }, (_, i) => {
                const hour = 8 + i;
                const time = `${hour.toString().padStart(2, '0')}:00`;
                return (
                  <option key={time} value={time}>
                    {time}
                  </option>
                );
              })}
            </select>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
            <div className="flex">
              <svg className="w-5 h-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="text-sm font-medium text-yellow-800">
                  Atenção
                </h3>
                <p className="text-sm text-yellow-700 mt-1">
                  {blockPeriod === 'day' && 'Este horário será bloqueado apenas para o dia selecionado.'}
                  {blockPeriod === 'week' && 'Este horário será bloqueado para todos os dias da semana atual.'}
                  {blockPeriod === 'month' && 'Este horário será bloqueado para todos os dias do mês atual.'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button 
              variant="outline" 
              onClick={() => {
                setIsBlockModalOpen(false);
                setSelectedTimeSlot('');
              }}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleBlockTimeSlot}
              disabled={!selectedTimeSlot}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Bloquear Horário
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal de Calendário */}
      <Modal
        isOpen={isCalendarModalOpen}
        onClose={closeCalendarModal}
        title="Calendário de Agendamentos"
        size="lg"
      >
        <div className="space-y-4">
          {/* Navegação do Calendário */}
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const newDate = new Date(calendarDate);
                newDate.setMonth(newDate.getMonth() - 1);
                setCalendarDate(newDate);
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
            
            <div className="flex items-center space-x-4">
              <select
                value={calendarDate.getMonth()}
                onChange={(e) => {
                  const newDate = new Date(calendarDate);
                  newDate.setMonth(parseInt(e.target.value));
                  setCalendarDate(newDate);
                }}
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={i}>
                    {new Date(2024, i, 1).toLocaleDateString('pt-BR', { month: 'long' })}
                  </option>
                ))}
              </select>
              
              <select
                value={calendarDate.getFullYear()}
                onChange={(e) => {
                  const newDate = new Date(calendarDate);
                  newDate.setFullYear(parseInt(e.target.value));
                  setCalendarDate(newDate);
                }}
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                {Array.from({ length: 10 }, (_, i) => {
                  const year = new Date().getFullYear() - 2 + i;
                  return (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  );
                })}
              </select>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const newDate = new Date(calendarDate);
                newDate.setMonth(newDate.getMonth() + 1);
                setCalendarDate(newDate);
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>

          {/* Grade do Calendário */}
          <div className="grid grid-cols-7 gap-1 w-full max-w-5xl mx-auto">
            {/* Cabeçalho dos dias da semana */}
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
              <div key={day} className="p-2 text-center font-medium text-gray-600 bg-gray-50 w-24 h-10 flex items-center justify-center">
                {day}
              </div>
            ))}
            
            {/* Dias do mês */}
            {(() => {
              const firstDay = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
              const lastDay = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0);
              const startDate = new Date(firstDay);
              startDate.setDate(startDate.getDate() - firstDay.getDay());
              
              const days = [];
              const currentDate = new Date(startDate);
              
              for (let i = 0; i < 42; i++) {
                const dayDate = new Date(currentDate);
                const isCurrentMonth = dayDate.getMonth() === calendarDate.getMonth();
                const isToday = dayDate.toDateString() === new Date().toDateString();
                const dateStr = dayDate.toISOString().split('T')[0];
                
                // Contar agendamentos para este dia (usando selectedDate como referência)
                 const dayAppointments = dayDate.toDateString() === selectedDate.toDateString() ? appointments : [];
                
                days.push(
                  <div
                    key={i}
                    className={`p-2 min-h-[60px] border border-gray-200 cursor-pointer hover:bg-gray-50 ${
                      !isCurrentMonth ? 'text-gray-400 bg-gray-50' : ''
                    } ${
                      isToday ? 'bg-blue-100 border-blue-300' : ''
                    }`}
                    onClick={() => {
                      if (isCurrentMonth) {
                        setSelectedDate(dayDate);
                        closeCalendarModal();
                      }
                    }}
                  >
                    <div className="text-sm font-medium">{dayDate.getDate()}</div>
                    {dayAppointments.length > 0 && (
                      <div className="mt-1">
                        <div className="text-xs bg-blue-500 text-white rounded px-1 py-0.5 inline-block">
                          {dayAppointments.length} agend.
                        </div>
                        {dayAppointments.slice(0, 2).map((apt, idx) => (
                          <div key={idx} className="text-xs text-gray-600 truncate mt-0.5">
                            {apt.time} - {apt.patient}
                          </div>
                        ))}
                        {dayAppointments.length > 2 && (
                          <div className="text-xs text-gray-500">+{dayAppointments.length - 2} mais</div>
                        )}
                      </div>
                    )}
                  </div>
                );
                
                currentDate.setDate(currentDate.getDate() + 1);
              }
              
              return days;
            })()}
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-gray-600">
              Clique em um dia para navegar até ele
            </div>
            <Button onClick={closeCalendarModal}>
              Fechar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Agendamentos;