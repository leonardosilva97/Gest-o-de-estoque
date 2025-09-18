import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent, Button, Input, Textarea, Modal } from '../components/ui';
import type { MedicalRecord, BeforeAfterPhoto, Patient } from '../types/index';

const Prontuario: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [selectedPatientName, setSelectedPatientName] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'dados' | 'historico' | 'fotos' | 'evolucao'>('dados');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'consulta' | 'foto'>('consulta');
  const [selectedPhoto, setSelectedPhoto] = useState<BeforeAfterPhoto | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [cameFromPatients, setCameFromPatients] = useState<boolean>(false);


  // Capturar dados da URL
  useEffect(() => {
    const patientId = searchParams.get('patientId');
    const patientName = searchParams.get('patientName');
    
    if (patientId && patientName) {
      setSelectedPatientId(patientId);
      setSelectedPatientName(decodeURIComponent(patientName));
      setSearchTerm(decodeURIComponent(patientName));
      setCameFromPatients(true); // Usuário veio da página de pacientes
    } else {
      setCameFromPatients(false); // Usuário acessou diretamente pelo menu
    }
  }, [searchParams]);

  // Dados mockados expandidos
  const patients = [
    { 
      id: '1', 
      name: 'Maria Silva Santos',
      email: 'maria.silva@email.com',
      phone: '(11) 99999-9999',
      birthDate: new Date('1985-03-15'),
      cpf: '123.456.789-00',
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
      address: {
        street: 'Rua Augusta, 789',
        neighborhood: 'Consolação',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01305-000'
      }
    },
  ];

  const medicalRecords: MedicalRecord[] = [
    {
      id: '1',
      patientId: '1',
      date: new Date('2024-01-15'),
      professionalId: 'prof1',
      type: 'consultation',
      chief_complaint: 'Deseja rejuvenescimento facial',
      history_present_illness: 'Paciente relata aparecimento de rugas de expressão nos últimos 2 anos, principalmente na região frontal e periorbital. Não apresenta dor ou desconforto.',
      physical_examination: 'Pele com sinais de fotoenvelhecimento grau II. Rugas dinâmicas em região frontal, glabelar e periorbital. Sulcos nasogenianos moderados. Pele com boa elasticidade.',
      diagnosis: 'Envelhecimento facial grau II - Rugas dinâmicas',
      treatment_plan: 'Aplicação de toxina botulínica em região frontal, glabelar e periorbital. Preenchimento com ácido hialurônico em sulcos nasogenianos.',
      medications: 'Não utiliza medicações regulares',
      allergies: ['Penicilina'],
      observations: 'Paciente sem contraindicações para o procedimento. Orientada sobre cuidados pré e pós-procedimento. Assinado termo de consentimento.',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      patientId: '1',
      date: new Date('2024-01-22'),
      professionalId: 'prof1',
      type: 'procedure',
      chief_complaint: '',
      history_present_illness: '',
      physical_examination: 'Pele limpa e preparada para procedimento',
      diagnosis: '',
      treatment_plan: 'Aplicação de 50 unidades de toxina botulínica',
      medications: '',
      observations: 'Procedimento realizado sem intercorrências. Aplicadas 20U em região frontal, 20U em glabelar e 10U em periorbital bilateral. Paciente orientada sobre cuidados pós-procedimento.',
      createdAt: new Date('2024-01-22'),
      updatedAt: new Date('2024-01-22')
    },
    {
      id: '3',
      patientId: '1',
      date: new Date('2024-02-05'),
      professionalId: 'prof1',
      type: 'follow_up',
      chief_complaint: 'Retorno para avaliação',
      history_present_illness: 'Paciente retorna após 15 dias do procedimento',
      physical_examination: 'Resultado satisfatório da aplicação. Redução significativa das rugas dinâmicas. Sem sinais de complicações.',
      diagnosis: 'Evolução satisfatória pós-procedimento',
      treatment_plan: 'Manter cuidados. Retorno em 3 meses para reavaliação',
      observations: 'Excelente resultado. Paciente muito satisfeita. Orientada sobre proteção solar e cuidados com a pele.',
      createdAt: new Date('2024-02-05'),
      updatedAt: new Date('2024-02-05')
    }
  ];

  // Filtrar pacientes baseado no termo de pesquisa
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Função para selecionar paciente
  const handleSelectPatient = (patient: any) => {
    setSelectedPatientId(patient.id);
    setSelectedPatientName(patient.name);
    setSearchTerm(patient.name);
    setShowSuggestions(false);
    setCameFromPatients(false); // Quando seleciona um paciente na própria tela, não mostra botão voltar
  };

  // Função para lidar com mudanças no input de pesquisa
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setShowSuggestions(value.length > 0);
    
    // Se o valor estiver vazio, limpar seleção
    if (value === '') {
      setSelectedPatientId('');
      setSelectedPatientName('');
    }
  };

  const beforeAfterPhotos: BeforeAfterPhoto[] = [
    {
      id: '1',
      patientId: '1',
      beforePhoto: {
        url: '/api/placeholder/300/400',
        filename: 'antes_frontal.jpg',
        uploadedAt: new Date('2024-01-15')
      },
      afterPhoto: {
        url: '/api/placeholder/300/400',
        filename: 'depois_frontal.jpg',
        uploadedAt: new Date('2024-02-15')
      },
      description: 'Região frontal - Antes e 30 dias após aplicação de toxina botulínica',
      treatmentDate: new Date('2024-01-22'),
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      patientId: '1',
      beforePhoto: {
        url: '/api/placeholder/300/400',
        filename: 'antes_periorbital.jpg',
        uploadedAt: new Date('2024-01-15')
      },
      afterPhoto: {
        url: '/api/placeholder/300/400',
        filename: 'depois_periorbital.jpg',
        uploadedAt: new Date('2024-02-15')
      },
      description: 'Região periorbital - Antes e 30 dias após aplicação de toxina botulínica',
      treatmentDate: new Date('2024-01-22'),
      createdAt: new Date('2024-01-15')
    }
  ];

  const professionals = [
    { id: 'prof1', name: 'Dr. Carlos Mendes' },
    { id: 'prof2', name: 'Dra. Ana Silva' }
  ];

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-100 text-blue-800';
      case 'procedure': return 'bg-purple-100 text-purple-800';
      case 'follow_up': return 'bg-green-100 text-green-800';
      case 'emergency': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRecordTypeText = (type: string) => {
    switch (type) {
      case 'consultation': return 'Consulta';
      case 'procedure': return 'Procedimento';
      case 'follow_up': return 'Retorno';
      case 'emergency': return 'Emergência';
      default: return 'Outros';
    }
  };

  const currentPatient = patients.find(p => p.id === selectedPatientId);
  const filteredRecords = medicalRecords.filter(record => record.patientId === selectedPatientId);
  const filteredPhotos = beforeAfterPhotos.filter(photo => photo.patientId === selectedPatientId);

  // Função para exportar histórico clínico
  const exportHistoricoClinico = () => {
    if (!currentPatient || filteredRecords.length === 0) {
      alert('Nenhum histórico disponível para exportação');
      return;
    }

    const content = `
HISTÓRICO CLÍNICO - ${currentPatient.name.toUpperCase()}
Data de Nascimento: ${currentPatient.birthDate.toLocaleDateString('pt-BR')}
Email: ${currentPatient.email}
Telefone: ${currentPatient.phone}
Idade: ${calculateAge(currentPatient.birthDate)} anos

ENDEREÇO:
${currentPatient.address?.street}
${currentPatient.address?.neighborhood}, ${currentPatient.address?.city} - ${currentPatient.address?.state}
CEP: ${currentPatient.address?.zipCode}

HISTÓRICO DE CONSULTAS:
${filteredRecords.map(record => `
Data: ${record.date.toLocaleDateString('pt-BR')}
Tipo: ${getRecordTypeText(record.type)}
Profissional: ${professionals.find(p => p.id === record.professionalId)?.name || 'N/A'}
Queixa Principal: ${record.chief_complaint || 'N/A'}
Exame Físico: ${record.physical_examination || 'N/A'}
Diagnóstico: ${record.diagnosis || 'N/A'}
Plano de Tratamento: ${record.treatment_plan || 'N/A'}
Medicações: ${record.medications || 'N/A'}
Observações: ${record.observations || 'N/A'}
${'='.repeat(80)}
`).join('')}

Relatório gerado em: ${new Date().toLocaleString('pt-BR')}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `historico_clinico_${currentPatient.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Função para exportar evolução do tratamento
  const exportEvolucaoTratamento = () => {
    if (!currentPatient || filteredRecords.length === 0) {
      alert('Nenhuma evolução disponível para exportação');
      return;
    }

    const procedimentos = filteredRecords.filter(r => r.type === 'procedure');
    const consultas = filteredRecords.filter(r => r.type === 'consultation');

    const content = `
EVOLUÇÃO DO TRATAMENTO - ${currentPatient.name.toUpperCase()}
Data de Nascimento: ${currentPatient.birthDate.toLocaleDateString('pt-BR')}
Email: ${currentPatient.email}

LINHA DO TEMPO - EVOLUÇÃO DO TRATAMENTO:
${filteredRecords.sort((a, b) => a.date.getTime() - b.date.getTime()).map((record, index) => `
${index + 1}. ${record.date.toLocaleDateString('pt-BR')} - ${getRecordTypeText(record.type)}
   Profissional: ${professionals.find(p => p.id === record.professionalId)?.name || 'N/A'}
   ${record.type === 'procedure' ? 'Procedimento' : 'Consulta'}: ${record.chief_complaint || record.treatment_plan || 'N/A'}
   ${record.treatment_plan ? `Tratamento: ${record.treatment_plan}` : ''}
   ${record.observations ? `Observações: ${record.observations}` : ''}
`).join('')}

RESUMO ESTATÍSTICO:
- Total de Consultas: ${consultas.length}
- Total de Procedimentos: ${procedimentos.length}
- Período de Tratamento: ${filteredRecords.length > 0 ? 
  `${new Date(Math.min(...filteredRecords.map(r => r.date.getTime()))).toLocaleDateString('pt-BR')} a ${new Date(Math.max(...filteredRecords.map(r => r.date.getTime()))).toLocaleDateString('pt-BR')}` : 'N/A'}

Relatório gerado em: ${new Date().toLocaleString('pt-BR')}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `evolucao_tratamento_${currentPatient.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1;
    }
    return age;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {cameFromPatients && (
            <Button variant="outline" onClick={() => navigate('/pacientes')}>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar
            </Button>
          )}
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">
              Prontuário - {selectedPatientName || 'Paciente'}
            </h1>
            <p className="text-neutral-600 mt-1">
              Histórico clínico completo e detalhado
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Input
              type="text"
              placeholder="Pesquisar paciente..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              onFocus={() => setShowSuggestions(searchTerm.length > 0)}
              className="w-64"
            />
            {showSuggestions && filteredPatients.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-neutral-300 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                {filteredPatients.map(patient => (
                  <button
                    key={patient.id}
                    onClick={() => handleSelectPatient(patient)}
                    className="w-full text-left px-3 py-2 hover:bg-neutral-50 border-b border-neutral-100 last:border-b-0"
                  >
                    <div className="font-medium text-neutral-900">{patient.name}</div>
                    <div className="text-sm text-neutral-600">{patient.email}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Button onClick={() => { setModalType('consulta'); setIsModalOpen(true); }}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nova Consulta
          </Button>
        </div>
      </div>



      {!selectedPatientId && (
        <Card>
          <CardHeader title="Lista de Pacientes" />
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nome
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Telefone
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Idade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {patients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{patient.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{patient.phone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{calculateAge(patient.birthDate)} anos</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            handleSelectPatient(patient);
                            setActiveTab('dados');
                          }}
                          className={selectedPatientId === patient.id ? 'bg-primary-50 border-primary-300' : ''}
                        >
                          {selectedPatientId === patient.id ? 'Selecionado' : 'Selecionar'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {selectedPatientId && (
        <>
          {/* Tabs */}
          <div className="border-b border-neutral-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('dados')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'dados'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                }`}
              >
                Dados do Paciente
              </button>
              <button
                onClick={() => setActiveTab('historico')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'historico'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                }`}
              >
                Histórico Clínico
                {activeTab === 'historico' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      exportHistoricoClinico();
                    }}
                    className="ml-2 text-xs"
                  >
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Exportar
                  </Button>
                )}
              </button>
              <button
                onClick={() => setActiveTab('fotos')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'fotos'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                }`}
              >
                Fotos Comparativas
              </button>
              <button
                onClick={() => setActiveTab('evolucao')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'evolucao'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                }`}
              >
                Evolução
                {activeTab === 'evolucao' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      exportEvolucaoTratamento();
                    }}
                    className="ml-2 text-xs"
                  >
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Exportar
                  </Button>
                )}
              </button>
            </nav>
          </div>

          {/* Conteúdo das Tabs */}
          {activeTab === 'dados' && currentPatient && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Dados Pessoais */}
              <Card>
                <CardHeader title="Dados Pessoais" />
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Nome Completo</label>
                      <p className="text-neutral-900 font-medium">{currentPatient.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Idade</label>
                      <p className="text-neutral-900">{calculateAge(currentPatient.birthDate)} anos</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Data de Nascimento</label>
                      <p className="text-neutral-900">{currentPatient.birthDate.toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">CPF</label>
                      <p className="text-neutral-900">{currentPatient.cpf}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Telefone</label>
                      <p className="text-neutral-900">{currentPatient.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                      <p className="text-neutral-900">{currentPatient.email}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Endereço */}
              <Card>
                <CardHeader title="Endereço" />
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Logradouro</label>
                    <p className="text-neutral-900">{currentPatient.address?.street}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Bairro</label>
                      <p className="text-neutral-900">{currentPatient.address?.neighborhood}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">CEP</label>
                      <p className="text-neutral-900">{currentPatient.address?.zipCode}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Cidade</label>
                      <p className="text-neutral-900">{currentPatient.address?.city}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Estado</label>
                      <p className="text-neutral-900">{currentPatient.address?.state}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Informações Médicas */}
              <Card>
                <CardHeader title="Informações Médicas" />
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Alergias Conhecidas</label>
                    <div className="flex flex-wrap gap-2">
                      {filteredRecords.length > 0 && filteredRecords[0].allergies?.map((allergy, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">
                          {allergy}
                        </span>
                      )) || <p className="text-neutral-500">Nenhuma alergia registrada</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Última Consulta</label>
                    <p className="text-neutral-900">
                      {filteredRecords.length > 0 
                        ? filteredRecords[filteredRecords.length - 1].date.toLocaleDateString('pt-BR')
                        : 'Nenhuma consulta registrada'
                      }
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Total de Consultas</label>
                    <p className="text-neutral-900">{filteredRecords.length}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Resumo de Tratamentos */}
              <Card>
                <CardHeader title="Resumo de Tratamentos" />
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Procedimentos Realizados</label>
                    <div className="space-y-2">
                      {filteredRecords.filter(r => r.type === 'procedure').map((record, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-neutral-50 rounded">
                          <span className="text-sm text-neutral-900">{record.treatment_plan}</span>
                          <span className="text-xs text-neutral-500">{record.date.toLocaleDateString('pt-BR')}</span>
                        </div>
                      ))}
                      {filteredRecords.filter(r => r.type === 'procedure').length === 0 && (
                        <p className="text-neutral-500">Nenhum procedimento registrado</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'historico' && (
            <div className="space-y-4">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <Card key={record.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            getRecordTypeColor(record.type)
                          }`}>
                            {getRecordTypeText(record.type)}
                          </span>
                          <h3 className="text-lg font-medium text-neutral-900">
                            {record.chief_complaint || getRecordTypeText(record.type)}
                          </h3>
                        </div>
                        <div className="text-right text-sm text-neutral-600">
                          <p>{record.date.toLocaleDateString('pt-BR')}</p>
                          <p>{professionals.find(p => p.id === record.professionalId)?.name}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {record.chief_complaint && (
                          <div>
                            <h4 className="font-medium text-neutral-700 mb-2">Queixa Principal:</h4>
                            <p className="text-neutral-600 text-sm">{record.chief_complaint}</p>
                          </div>
                        )}
                        
                        {record.history_present_illness && (
                          <div>
                            <h4 className="font-medium text-neutral-700 mb-2">História da Doença Atual:</h4>
                            <p className="text-neutral-600 text-sm">{record.history_present_illness}</p>
                          </div>
                        )}
                        
                        {record.physical_examination && (
                          <div>
                            <h4 className="font-medium text-neutral-700 mb-2">Exame Físico:</h4>
                            <p className="text-neutral-600 text-sm">{record.physical_examination}</p>
                          </div>
                        )}
                        
                        {record.diagnosis && (
                          <div>
                            <h4 className="font-medium text-neutral-700 mb-2">Diagnóstico:</h4>
                            <p className="text-neutral-600 text-sm">{record.diagnosis}</p>
                          </div>
                        )}
                        
                        {record.treatment_plan && (
                          <div>
                            <h4 className="font-medium text-neutral-700 mb-2">Plano de Tratamento:</h4>
                            <p className="text-neutral-600 text-sm">{record.treatment_plan}</p>
                          </div>
                        )}
                        
                        {record.medications && (
                          <div>
                            <h4 className="font-medium text-neutral-700 mb-2">Medicações:</h4>
                            <p className="text-neutral-600 text-sm">{record.medications}</p>
                          </div>
                        )}
                      </div>
                      
                      {record.observations && (
                        <div className="mt-4 pt-4 border-t border-neutral-200">
                          <h4 className="font-medium text-neutral-700 mb-2">Observações:</h4>
                          <p className="text-neutral-600 text-sm">{record.observations}</p>
                        </div>
                      )}
                      
                      <div className="flex justify-end mt-4 pt-4 border-t border-neutral-200">
                        <Button variant="outline" size="sm">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Editar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <svg className="w-12 h-12 text-neutral-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-neutral-600">Nenhum registro encontrado para este paciente</p>
                    <Button className="mt-4" onClick={() => { setModalType('consulta'); setIsModalOpen(true); }}>
                      Adicionar Primeira Consulta
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {activeTab === 'fotos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-neutral-900">Fotos Comparativas</h2>
                <Button onClick={() => { setModalType('foto'); setIsModalOpen(true); }}>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Adicionar Fotos
                </Button>
              </div>
              
              {filteredPhotos.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredPhotos.map((photo) => (
                    <Card key={photo.id} className="overflow-hidden">
                      <CardHeader 
                        title={`Tratamento - ${photo.treatmentDate.toLocaleDateString('pt-BR')}`}
                        subtitle={photo.description} 
                      />
                      <CardContent className="p-0">
                        <div className="grid grid-cols-2">
                          <div className="relative">
                            <img 
                              src={photo.beforePhoto.url} 
                              alt="Antes" 
                              className="w-full h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setSelectedPhoto(photo)}
                            />
                            <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                              Antes
                            </div>
                          </div>
                          <div className="relative">
                            <img 
                              src={photo.afterPhoto?.url || '/api/placeholder/300/400'} 
                              alt="Depois" 
                              className="w-full h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setSelectedPhoto(photo)}
                            />
                            <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                              Depois
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <p className="text-sm text-neutral-600 mb-2">{photo.description}</p>
                          <p className="text-xs text-neutral-500">
                            Tratamento realizado em: {photo.treatmentDate.toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <svg className="w-12 h-12 text-neutral-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-neutral-600">Nenhuma foto encontrada para este paciente</p>
                    <Button className="mt-4" onClick={() => { setModalType('foto'); setIsModalOpen(true); }}>
                      Adicionar Primeiras Fotos
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {activeTab === 'evolucao' && (
            <Card>
              <CardHeader title="Linha do Tempo - Evolução do Tratamento" />
              <CardContent>
                <div className="space-y-6">
                  {filteredRecords.map((record, index) => (
                    <div key={record.id} className="flex items-start space-x-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${
                          record.type === 'consultation' ? 'bg-blue-500' :
                          record.type === 'procedure' ? 'bg-purple-500' : 
                          record.type === 'follow_up' ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                        {index < filteredRecords.length - 1 && (
                          <div className="w-0.5 h-16 bg-neutral-200 mt-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            getRecordTypeColor(record.type)
                          }`}>
                            {getRecordTypeText(record.type)}
                          </span>
                          <span className="text-sm text-neutral-500">{record.date.toLocaleDateString('pt-BR')}</span>
                        </div>
                        <h3 className="font-medium text-neutral-900 mb-1">
                          {record.chief_complaint || getRecordTypeText(record.type)}
                        </h3>
                        <p className="text-sm text-neutral-600 mb-2">{record.history_present_illness}</p>
                        {record.diagnosis && (
                          <p className="text-sm text-neutral-800 mb-1"><strong>Diagnóstico:</strong> {record.diagnosis}</p>
                        )}
                        {record.treatment_plan && (
                          <p className="text-sm text-neutral-800"><strong>Tratamento:</strong> {record.treatment_plan}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  {filteredRecords.length === 0 && (
                    <p className="text-center text-neutral-500 py-8">Nenhum registro encontrado para este paciente</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Modal Nova Consulta */}
      {modalType === 'consulta' && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Nova Consulta Estética"
          size="lg"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Objetivo do Tratamento" placeholder="Ex: Rejuvenescimento facial, harmonização..." required />
              <Input label="Data da Consulta" type="date" required />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Tipo de Atendimento</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="consultation">Consulta Inicial</option>
                  <option value="procedure">Procedimento Estético</option>
                  <option value="follow_up">Retorno/Avaliação</option>
                  <option value="maintenance">Manutenção</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Profissional</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  {professionals.map(prof => (
                    <option key={prof.id} value={prof.id}>{prof.name}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <Textarea label="Queixas e Expectativas" placeholder="Descreva as principais queixas estéticas e expectativas do paciente..." rows={3} />
            <Textarea label="Avaliação Estética" placeholder="Análise facial/corporal, assimetrias, sinais de envelhecimento..." rows={3} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Textarea label="Procedimentos Realizados" placeholder="Toxina botulínica, preenchimento, bioestimuladores..." rows={3} />
              <Textarea label="Produtos Utilizados" placeholder="Marca, quantidade, diluição..." rows={3} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Contraindicações" placeholder="Gravidez, alergias, medicamentos..." />
              <Input label="Próximo Retorno" type="date" />
            </div>
            
            <Textarea label="Cuidados Pós-Procedimento" placeholder="Orientações para casa, restrições, cuidados..." rows={2} />
            <Textarea label="Observações Gerais" placeholder="Informações adicionais relevantes..." rows={2} />
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">
                Salvar Consulta
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Modal Adicionar Fotos */}
      {modalType === 'foto' && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Adicionar Fotos Comparativas"
          size="lg"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Data do Tratamento" type="date" required />
              <Textarea label="Descrição" placeholder="Ex: Região frontal - Antes e após toxina botulínica" rows={2} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Foto Antes</label>
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors cursor-pointer">
                  <svg className="w-8 h-8 text-neutral-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <p className="text-sm text-neutral-600">Clique para adicionar foto</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Foto Depois</label>
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors cursor-pointer">
                  <svg className="w-8 h-8 text-neutral-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <p className="text-sm text-neutral-600">Clique para adicionar foto</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">
                Salvar Fotos
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Modal Visualizar Foto */}
      {selectedPhoto && (
        <Modal
          isOpen={!!selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          title="Visualizar Fotos"
          size="xl"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Antes</h3>
              <img 
                src={selectedPhoto.beforePhoto.url} 
                alt="Antes" 
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Depois</h3>
              <img 
                src={selectedPhoto.afterPhoto?.url || '/api/placeholder/300/400'} 
                alt="Depois" 
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
          </div>
          <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
            <p className="text-sm text-neutral-600">{selectedPhoto.description}</p>
            <p className="text-xs text-neutral-500 mt-2">
              Tratamento realizado em: {selectedPhoto.treatmentDate.toLocaleDateString('pt-BR')}
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Prontuario;