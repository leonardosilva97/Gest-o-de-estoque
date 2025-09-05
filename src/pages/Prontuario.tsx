import React, { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input, Textarea, Modal } from '../components/ui';
import type { MedicalRecord, BeforeAfterPhoto } from '../types/index';

const Prontuario: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState<string>('1');
  const [activeTab, setActiveTab] = useState<'historico' | 'fotos' | 'evolucao'>('historico');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'consulta' | 'foto'>('consulta');
  const [selectedPhoto, setSelectedPhoto] = useState<BeforeAfterPhoto | null>(null);

  // Dados mockados
  const patients = [
    { id: '1', name: 'Maria Silva Santos' },
    { id: '2', name: 'João Santos Oliveira' },
    { id: '3', name: 'Ana Costa Lima' },
  ];

  const medicalRecords: MedicalRecord[] = [
    {
      id: '1',
      patientId: '1',
      date: new Date('2024-01-15'),
      type: 'consultation',
      title: 'Consulta de Avaliação',
      description: 'Paciente apresenta sinais de envelhecimento facial, com rugas de expressão na região periorbital e sulcos nasogenianos. Solicitou tratamento para rejuvenescimento.',
      diagnosis: 'Envelhecimento facial grau II',
      treatment: 'Aplicação de toxina botulínica + preenchimento com ácido hialurônico',
      observations: 'Paciente sem contraindicações. Orientada sobre cuidados pós-procedimento.',
      professionalId: 'prof1',
      professionalName: 'Dr. Carlos Mendes',
      attachments: []
    },
    {
      id: '2',
      patientId: '1',
      date: new Date('2024-01-22'),
      type: 'procedure',
      title: 'Aplicação de Toxina Botulínica',
      description: 'Realizada aplicação de 50 unidades de toxina botulínica na região frontal, glabelar e periorbital.',
      diagnosis: '',
      treatment: 'Toxina botulínica - 50U',
      observations: 'Procedimento realizado sem intercorrências. Paciente orientada sobre cuidados.',
      professionalId: 'prof1',
      professionalName: 'Dr. Carlos Mendes',
      attachments: []
    },
    {
      id: '3',
      patientId: '1',
      date: new Date('2024-02-05'),
      type: 'followup',
      title: 'Retorno - 15 dias',
      description: 'Paciente retorna para avaliação pós-procedimento. Resultado satisfatório, sem complicações.',
      diagnosis: '',
      treatment: '',
      observations: 'Excelente resultado. Paciente satisfeita. Agendado retorno em 3 meses.',
      professionalId: 'prof1',
      professionalName: 'Dr. Carlos Mendes',
      attachments: []
    }
  ];

  const beforeAfterPhotos: BeforeAfterPhoto[] = [
    {
      id: '1',
      patientId: '1',
      beforePhoto: '/api/placeholder/300/400',
      afterPhoto: '/api/placeholder/300/400',
      date: new Date('2024-01-15'),
      procedure: 'Toxina Botulínica + Preenchimento',
      description: 'Região frontal e periorbital - Antes e 30 dias após',
      tags: ['frontal', 'periorbital', 'toxina', 'preenchimento']
    },
    {
      id: '2',
      patientId: '1',
      beforePhoto: '/api/placeholder/300/400',
      afterPhoto: '/api/placeholder/300/400',
      date: new Date('2024-02-01'),
      procedure: 'Preenchimento Labial',
      description: 'Aumento de volume labial - Antes e 15 dias após',
      tags: ['labial', 'preenchimento', 'volume']
    }
  ];

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-brand-100 text-brand-800';
      case 'procedure': return 'bg-gold-100 text-gold-800';
      case 'followup': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRecordTypeText = (type: string) => {
    switch (type) {
      case 'consultation': return 'Consulta';
      case 'procedure': return 'Procedimento';
      case 'followup': return 'Retorno';
      default: return 'Outros';
    }
  };

  const filteredRecords = medicalRecords.filter(record => record.patientId === selectedPatient);
  const filteredPhotos = beforeAfterPhotos.filter(photo => photo.patientId === selectedPatient);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Prontuário Eletrônico</h1>
          <p className="text-neutral-600 mt-1">
            Histórico clínico e evolução dos pacientes
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
          >
            {patients.map(patient => (
              <option key={patient.id} value={patient.id}>{patient.name}</option>
            ))}
          </select>
          <Button onClick={() => { setModalType('consulta'); setIsModalOpen(true); }}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nova Consulta
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('historico')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'historico'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
            }`}
          >
            Histórico Clínico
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
          </button>
        </nav>
      </div>

      {/* Conteúdo das Tabs */}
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
                      <h3 className="text-lg font-medium text-neutral-900">{record.title}</h3>
                    </div>
                    <div className="text-right text-sm text-neutral-600">
                      <p>{record.date.toLocaleDateString('pt-BR')}</p>
                      <p>{record.professionalName}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {record.description && (
                      <div>
                        <h4 className="font-medium text-neutral-700 mb-1">Descrição:</h4>
                        <p className="text-neutral-600">{record.description}</p>
                      </div>
                    )}
                    
                    {record.diagnosis && (
                      <div>
                        <h4 className="font-medium text-neutral-700 mb-1">Diagnóstico:</h4>
                        <p className="text-neutral-600">{record.diagnosis}</p>
                      </div>
                    )}
                    
                    {record.treatment && (
                      <div>
                        <h4 className="font-medium text-neutral-700 mb-1">Tratamento:</h4>
                        <p className="text-neutral-600">{record.treatment}</p>
                      </div>
                    )}
                    
                    {record.observations && (
                      <div>
                        <h4 className="font-medium text-neutral-700 mb-1">Observações:</h4>
                        <p className="text-neutral-600">{record.observations}</p>
                      </div>
                    )}
                  </div>
                  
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
                    title={photo.procedure} 
                    subtitle={photo.date.toLocaleDateString('pt-BR')} 
                  />
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2">
                      <div className="relative">
                        <img 
                          src={photo.beforePhoto} 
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
                          src={photo.afterPhoto} 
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
                      <div className="flex flex-wrap gap-1">
                        {photo.tags.map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-100 text-neutral-700">
                            {tag}
                          </span>
                        ))}
                      </div>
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
                      record.type === 'consultation' ? 'bg-primary-500' :
                      record.type === 'procedure' ? 'bg-secondary-500' : 'bg-success-500'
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
                    <h3 className="font-medium text-neutral-900 mb-1">{record.title}</h3>
                    <p className="text-sm text-neutral-600">{record.description}</p>
                    {record.treatment && (
                      <p className="text-sm text-neutral-800 mt-1"><strong>Tratamento:</strong> {record.treatment}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modal Nova Consulta */}
      {modalType === 'consulta' && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Nova Consulta"
          size="lg"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Título da Consulta" placeholder="Ex: Consulta de Avaliação" required />
              <Input label="Data" type="date" required />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Tipo de Registro</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="consultation">Consulta</option>
                  <option value="procedure">Procedimento</option>
                  <option value="followup">Retorno</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Profissional</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="prof1">Dr. Carlos Mendes</option>
                  <option value="prof2">Dra. Ana Silva</option>
                </select>
              </div>
            </div>
            
            <Textarea label="Descrição" placeholder="Descreva os detalhes da consulta..." rows={3} required />
            <Textarea label="Diagnóstico" placeholder="Diagnóstico clínico..." rows={2} />
            <Textarea label="Tratamento" placeholder="Tratamento realizado ou prescrito..." rows={2} />
            <Textarea label="Observações" placeholder="Observações adicionais..." rows={2} />
            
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
              <Input label="Procedimento" placeholder="Ex: Toxina Botulínica" required />
              <Input label="Data" type="date" required />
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
            
            <Textarea label="Descrição" placeholder="Descreva as fotos e o resultado..." rows={3} />
            <Input label="Tags" placeholder="Ex: frontal, periorbital, toxina (separadas por vírgula)" />
            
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

      {/* Modal Visualização de Foto */}
      {selectedPhoto && (
        <Modal
          isOpen={!!selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          title={selectedPhoto.procedure}
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Antes</h3>
                <img src={selectedPhoto.beforePhoto} alt="Antes" className="w-full rounded-lg" />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Depois</h3>
                <img src={selectedPhoto.afterPhoto} alt="Depois" className="w-full rounded-lg" />
              </div>
            </div>
            <div>
              <p className="text-neutral-600 mb-2">{selectedPhoto.description}</p>
              <p className="text-sm text-neutral-500">Data: {selectedPhoto.date.toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Prontuario;