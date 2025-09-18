import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent, Button, Input, Textarea, Modal } from '../components/ui';
import type { PatientFormData } from '../types/index';

const Pacientes: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingPatient, setEditingPatient] = useState<any>(null);
  const [isInactivateModalOpen, setIsInactivateModalOpen] = useState(false);
  const [patientToInactivate, setPatientToInactivate] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    cpf: '',
    street: '',
    neighborhood: '',
    city: '',
    state: '',
    zipCode: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelationship: '',
    allergies: '',
    medicalHistory: '',
    preferredProfessional: '',
    notes: ''
  });

  // Dados mockados expandidos
  const patients = [
    {
      id: '1',
      name: 'Maria Silva Santos',
      email: 'maria.silva@email.com',
      phone: '(11) 99999-9999',
      birthDate: new Date('1985-03-15'),
      cpf: '123.456.789-00',
      lastVisit: new Date('2024-01-15'),
      totalVisits: 12,
      status: 'active',
      totalSpent: 1850.00,
      nextAppointment: new Date('2024-02-10'),
      allergies: ['Dipirona', 'Penicilina'],
      medicalHistory: ['Dermatite atópica', 'Melasma'],
      preferredProfessional: 'Dr. João',
      address: {
        street: 'Rua das Flores, 123',
        neighborhood: 'Centro',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01234-567'
      },
      emergencyContact: {
        name: 'João Silva',
        phone: '(11) 88888-8888',
        relationship: 'Esposo'
      }
    },
    {
      id: '2',
      name: 'João Santos Oliveira',
      email: 'joao.santos@email.com',
      phone: '(11) 88888-8888',
      birthDate: new Date('1978-07-22'),
      cpf: '987.654.321-00',
      lastVisit: new Date('2024-01-10'),
      totalVisits: 8,
      status: 'active',
      totalSpent: 960.00,
      nextAppointment: new Date('2024-02-15'),
      allergies: [],
      medicalHistory: ['Acne', 'Rosácea'],
      preferredProfessional: 'Dra. Maria',
      address: {
        street: 'Av. Paulista, 456',
        neighborhood: 'Bela Vista',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01310-100'
      },
      emergencyContact: {
        name: 'Maria Oliveira',
        phone: '(11) 77777-7777',
        relationship: 'Esposa'
      }
    },
    {
      id: '3',
      name: 'Ana Costa Lima',
      email: 'ana.costa@email.com',
      phone: '(11) 77777-7777',
      birthDate: new Date('1992-11-08'),
      cpf: '456.789.123-00',
      lastVisit: new Date('2023-12-20'),
      totalVisits: 5,
      status: 'inactive',
      totalSpent: 750.00,
      nextAppointment: null,
      allergies: ['Ácido salicílico'],
      medicalHistory: ['Pele sensível'],
      preferredProfessional: 'Dra. Ana',
      address: {
        street: 'Rua Augusta, 789',
        neighborhood: 'Consolação',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01305-000'
      },
      emergencyContact: {
        name: 'Carlos Lima',
        phone: '(11) 66666-6666',
        relationship: 'Pai'
      }
    },
    {
      id: '4',
      name: 'Carlos Mendes Silva',
      email: 'carlos.mendes@email.com',
      phone: '(11) 66666-6666',
      birthDate: new Date('1990-05-12'),
      cpf: '789.123.456-00',
      lastVisit: new Date('2024-01-20'),
      totalVisits: 15,
      status: 'active',
      totalSpent: 2100.00,
      nextAppointment: new Date('2024-02-05'),
      allergies: [],
      medicalHistory: ['Cicatrizes de acne', 'Manchas solares'],
      preferredProfessional: 'Dr. João',
      address: {
        street: 'Rua dos Jardins, 321',
        neighborhood: 'Jardins',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01234-890'
      },
      emergencyContact: {
        name: 'Ana Mendes',
        phone: '(11) 55555-5555',
        relationship: 'Irmã'
      }
    },
  ];

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1;
    }
    return age;
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600';
  };

  const getStatusText = (status: string) => {
    return status === 'active' ? 'Ativo' : 'Inativo';
  };

  // Função para limpar o formulário
  const clearForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      birthDate: '',
      cpf: '',
      street: '',
      neighborhood: '',
      city: '',
      state: '',
      zipCode: '',
      emergencyContactName: '',
      emergencyContactPhone: '',
      emergencyContactRelationship: '',
      allergies: '',
      medicalHistory: '',
      preferredProfessional: '',
      notes: ''
    });
  };

  // Função para preencher o formulário com dados do paciente
  const fillFormWithPatientData = (patient: any) => {
    setFormData({
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      birthDate: patient.birthDate.toISOString().split('T')[0],
      cpf: patient.cpf,
      street: patient.address.street,
      neighborhood: patient.address.neighborhood,
      city: patient.address.city,
      state: patient.address.state,
      zipCode: patient.address.zipCode,
      emergencyContactName: patient.emergencyContact.name,
      emergencyContactPhone: patient.emergencyContact.phone,
      emergencyContactRelationship: patient.emergencyContact.relationship,
      allergies: patient.allergies.join(', '),
      medicalHistory: patient.medicalHistory.join(', '),
      preferredProfessional: patient.preferredProfessional,
      notes: ''
    });
  };

  // Handler para editar paciente
  const handleEditPatient = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      setEditingPatient(patient);
      setIsEditMode(true);
      fillFormWithPatientData(patient);
      setIsModalOpen(true);
    }
  };

  // Handler para mudanças no formulário
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handler para submit do formulário
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditMode && editingPatient) {
      // Lógica para salvar edição
      console.log('Salvando edição do paciente:', editingPatient.id, formData);
      // Aqui você implementaria a lógica para atualizar o paciente
    } else {
      // Lógica para criar novo paciente
      console.log('Criando novo paciente:', formData);
      // Aqui você implementaria a lógica para criar um novo paciente
    }
    
    // Fechar modal e limpar estados
    setIsModalOpen(false);
    setIsEditMode(false);
    setEditingPatient(null);
    clearForm();
  };

  // Handler para abrir modal de inativação
  const handleInactivatePatient = (patient: any) => {
    setPatientToInactivate(patient);
    setIsInactivateModalOpen(true);
  };

  // Handler para confirmar inativação
  const handleConfirmInactivation = () => {
    if (patientToInactivate) {
      console.log('Inativando paciente:', patientToInactivate.id);
      // Aqui você implementaria a lógica para inativar o paciente
      // Por exemplo: updatePatientStatus(patientToInactivate.id, 'inactive');
    }
    
    // Fechar modal e limpar estados
    setIsInactivateModalOpen(false);
    setPatientToInactivate(null);
  };

  // Handler para cancelar inativação
  const handleCancelInactivation = () => {
    setIsInactivateModalOpen(false);
    setPatientToInactivate(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pacientes</h1>
          <p className="text-gray-600 mt-1">
            Gerencie o cadastro de pacientes da clínica
          </p>
        </div>
        <Button onClick={() => {
          clearForm();
          setIsEditMode(false);
          setEditingPatient(null);
          setIsModalOpen(true);
        }}>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Novo Paciente
        </Button>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Input
                placeholder="Buscar por nome, email ou telefone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-80"
                leftIcon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            </div>
            <div className="flex items-center space-x-2">
              <select 
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Todos os status</option>
                <option value="active">Ativos</option>
                <option value="inactive">Inativos</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Pacientes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader 
              title="Lista de Pacientes" 
              subtitle={`${filteredPatients.length} paciente(s) encontrado(s)`} 
            />
            <CardContent className="p-0">
              <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto scrollbar-hide">
                {filteredPatients.map((patient) => (
                  <div 
                    key={patient.id} 
                    className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedPatient === patient.id ? 'bg-brand-50 border-l-4 border-brand-500' : ''
                    }`}
                    onClick={() => setSelectedPatient(patient.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center">
                          <span className="text-brand-600 font-medium text-lg">
                            {patient.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{patient.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <span>{patient.email}</span>
                            <span>•</span>
                            <span>{patient.phone}</span>
                            <span>•</span>
                            <span>{calculateAge(patient.birthDate)} anos</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          getStatusColor(patient.status)
                        }`}>
                          {getStatusText(patient.status)}
                        </span>
                        <p className="text-sm text-gray-600 mt-1">
                          {patient.totalVisits} consulta(s)
                        </p>
                        <p className="text-xs text-gray-500">
                          Última: {patient.lastVisit.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detalhes do Paciente */}
        <div>
          {selectedPatient ? (
            (() => {
              const patient = patients.find(p => p.id === selectedPatient);
              if (!patient) return null;
              
              return (
                <div className="space-y-4">
                  <Card>
                    <CardHeader title="Detalhes do Paciente" />
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-brand-600 font-medium text-xl">
                              {patient.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </span>
                          </div>
                          <h3 className="font-medium text-gray-900">{patient.name}</h3>
                          <p className="text-sm text-gray-600">{calculateAge(patient.birthDate)} anos</p>
                        </div>
                        
                        <div className="space-y-4 text-sm max-h-64 overflow-y-auto scrollbar-hide p-4">
                          <div>
                            <span className="font-medium text-gray-700">Email:</span>
                            <p className="text-gray-600">{patient.email}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Telefone:</span>
                            <p className="text-gray-600">{patient.phone}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">CPF:</span>
                            <p className="text-gray-600">{patient.cpf}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Profissional Preferido:</span>
                            <p className="text-gray-600">{patient.preferredProfessional}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Endereço:</span>
                            <p className="text-gray-600">
                              {patient.address.street}<br/>
                              {patient.address.neighborhood}, {patient.address.city} - {patient.address.state}<br/>
                              CEP: {patient.address.zipCode}
                            </p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Contato de Emergência:</span>
                            <p className="text-gray-600">
                              {patient.emergencyContact.name} ({patient.emergencyContact.relationship})<br/>
                              {patient.emergencyContact.phone}
                            </p>
                          </div>
                          {patient.allergies.length > 0 && (
                            <div>
                              <span className="font-medium text-gray-700">Alergias:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {patient.allergies.map((allergy, index) => (
                                  <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                    {allergy}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {patient.medicalHistory.length > 0 && (
                            <div>
                              <span className="font-medium text-gray-700">Histórico Médico:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {patient.medicalHistory.map((condition, index) => (
                                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                    {condition}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader title="Estatísticas" />
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Total de Consultas</span>
                          <span className="font-medium">{patient.totalVisits}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Última Consulta</span>
                          <span className="font-medium">{patient.lastVisit.toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Próxima Consulta</span>
                          <span className="font-medium">
                            {patient.nextAppointment ? patient.nextAppointment.toLocaleDateString('pt-BR') : 'Não agendada'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Total Gasto</span>
                          <span className="font-medium text-green-600">R$ {patient.totalSpent.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Ticket Médio</span>
                          <span className="font-medium">R$ {(patient.totalSpent / patient.totalVisits).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Status</span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            getStatusColor(patient.status)
                          }`}>
                            {getStatusText(patient.status)}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader title="Ações" />
                    <CardContent>
                      <div className="space-y-2 p-4">
                        <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => handleEditPatient(patient.id)}>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Editar Dados
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate('/agendamentos')}>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Agendar Consulta
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate(`/prontuario?patientId=${patient.id}&patientName=${encodeURIComponent(patient.name)}`)}>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Ver Prontuário
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate(`/historico-financeiro/${patient.id}`)}>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                          Histórico Financeiro
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Enviar Email
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => handleInactivatePatient(patient)}>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Inativar Paciente
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })()
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p className="text-gray-600">Selecione um paciente para ver os detalhes</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Modal Novo/Editar Paciente */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setIsEditMode(false);
          setEditingPatient(null);
          clearForm();
        }}
        title={isEditMode ? "Editar Paciente" : "Novo Paciente"}
        size="lg"
      >
        <form className="space-y-4" onSubmit={handleFormSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="Nome Completo" 
              placeholder="Digite o nome completo" 
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required 
            />
            <Input 
              label="Email" 
              type="email" 
              placeholder="email@exemplo.com" 
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input 
              label="Telefone" 
              placeholder="(11) 99999-9999" 
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              required 
            />
            <Input 
              label="Data de Nascimento" 
              type="date" 
              value={formData.birthDate}
              onChange={(e) => handleInputChange('birthDate', e.target.value)}
              required 
            />
            <Input 
              label="CPF" 
              placeholder="000.000.000-00" 
              value={formData.cpf}
              onChange={(e) => handleInputChange('cpf', e.target.value)}
            />
          </div>
          
          <div className="border-t pt-4">
            <h3 className="font-medium text-gray-900 mb-3">Endereço</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input 
                label="CEP" 
                placeholder="00000-000" 
                value={formData.zipCode}
                onChange={(e) => handleInputChange('zipCode', e.target.value)}
                className="md:col-span-1" 
              />
              <Input 
                label="Rua" 
                placeholder="Nome da rua" 
                value={formData.street}
                onChange={(e) => handleInputChange('street', e.target.value)}
                className="md:col-span-2" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <Input 
                label="Bairro" 
                placeholder="Centro" 
                value={formData.neighborhood}
                onChange={(e) => handleInputChange('neighborhood', e.target.value)}
              />
              <Input 
                label="Cidade" 
                placeholder="São Paulo" 
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
              />
              <Input 
                label="Estado" 
                placeholder="SP" 
                value={formData.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-medium text-gray-900 mb-3">Contato de Emergência</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input 
                label="Nome" 
                placeholder="Nome do contato" 
                value={formData.emergencyContactName}
                onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
              />
              <Input 
                label="Telefone" 
                placeholder="(11) 99999-9999" 
                value={formData.emergencyContactPhone}
                onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
              />
              <Input 
                label="Parentesco" 
                placeholder="Ex: Esposo, Mãe, Pai" 
                value={formData.emergencyContactRelationship}
                onChange={(e) => handleInputChange('emergencyContactRelationship', e.target.value)}
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-medium text-gray-900 mb-3">Informações Médicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                label="Profissional Preferido" 
                placeholder="Dr. João, Dra. Maria" 
                value={formData.preferredProfessional}
                onChange={(e) => handleInputChange('preferredProfessional', e.target.value)}
              />
              <Input 
                label="Alergias" 
                placeholder="Dipirona, Penicilina (separar por vírgula)" 
                value={formData.allergies}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
              />
            </div>
            <div className="mt-4">
              <Textarea 
                label="Histórico Médico" 
                placeholder="Dermatite atópica, Melasma (separar por vírgula)" 
                value={formData.medicalHistory}
                onChange={(e) => handleInputChange('medicalHistory', e.target.value)}
                rows={3} 
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              variant="outline" 
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setIsEditMode(false);
                setEditingPatient(null);
                clearForm();
              }}
            >
              Cancelar
            </Button>
            <Button type="submit">
              {isEditMode ? "Salvar Alterações" : "Cadastrar Paciente"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal de Confirmação de Inativação */}
      <Modal 
        isOpen={isInactivateModalOpen} 
        onClose={handleCancelInactivation}
        title="Confirmar Inativação"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900">
                Tem certeza que deseja inativar este paciente?
              </h3>
              {patientToInactivate && (
                <p className="text-sm text-gray-600 mt-1">
                  <strong>{patientToInactivate.name}</strong> será marcado como inativo e não aparecerá nas listagens principais.
                </p>
              )}
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
            <div className="flex">
              <svg className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="text-sm text-yellow-700">
                <p><strong>Atenção:</strong> Esta ação pode ser revertida posteriormente através das configurações do sistema.</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              variant="outline" 
              onClick={handleCancelInactivation}
            >
              Cancelar
            </Button>
            <Button 
              variant="danger"
              onClick={handleConfirmInactivation}
            >
              Sim, Inativar Paciente
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Pacientes;