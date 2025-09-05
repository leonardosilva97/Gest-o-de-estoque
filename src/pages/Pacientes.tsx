import React, { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input, Textarea, Modal } from '../components/ui';
import type { PatientFormData } from '../types/index';

const Pacientes: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  // Dados mockados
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
      address: {
        street: 'Rua das Flores, 123',
        neighborhood: 'Centro',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01234-567'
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
      address: {
        street: 'Av. Paulista, 456',
        neighborhood: 'Bela Vista',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01310-100'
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
      address: {
        street: 'Rua Augusta, 789',
        neighborhood: 'Consolação',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01305-000'
      }
    },
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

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
        <Button onClick={() => setIsModalOpen(true)}>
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
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
                <option value="all">Todos os status</option>
                <option value="active">Ativos</option>
                <option value="inactive">Inativos</option>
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
              <div className="divide-y divide-gray-200">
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
                        
                        <div className="space-y-3 text-sm">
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
                            <span className="font-medium text-gray-700">Endereço:</span>
                            <p className="text-gray-600">
                              {patient.address.street}<br/>
                              {patient.address.neighborhood}, {patient.address.city} - {patient.address.state}<br/>
                              CEP: {patient.address.zipCode}
                            </p>
                          </div>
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
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Editar Dados
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Agendar Consulta
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Ver Prontuário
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

      {/* Modal Novo Paciente */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Novo Paciente"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nome Completo" placeholder="Digite o nome completo" required />
            <Input label="Email" type="email" placeholder="email@exemplo.com" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input label="Telefone" placeholder="(11) 99999-9999" required />
            <Input label="Data de Nascimento" type="date" required />
            <Input label="CPF" placeholder="000.000.000-00" />
          </div>
          
          <div className="border-t pt-4">
            <h3 className="font-medium text-gray-900 mb-3">Endereço</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="CEP" placeholder="00000-000" className="md:col-span-1" />
              <Input label="Rua" placeholder="Nome da rua" className="md:col-span-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <Input label="Número" placeholder="123" />
              <Input label="Complemento" placeholder="Apto 45" />
              <Input label="Bairro" placeholder="Centro" />
              <Input label="Cidade" placeholder="São Paulo" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <Input label="Estado" placeholder="SP" />
              <Textarea label="Observações" placeholder="Observações adicionais sobre o paciente" rows={3} />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Cadastrar Paciente
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Pacientes;