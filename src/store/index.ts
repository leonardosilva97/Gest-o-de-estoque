import { create } from 'zustand';
import { Patient, Appointment, MedicalRecord, Payment, BeforeAfterPhoto } from '../types';

// Interface para o estado da aplicação
interface AppState {
  // Pacientes
  patients: Patient[];
  selectedPatient: Patient | null;
  
  // Agendamentos
  appointments: Appointment[];
  selectedDate: Date;
  viewMode: 'day' | 'week' | 'month';
  
  // Prontuário
  medicalRecords: MedicalRecord[];
  beforeAfterPhotos: BeforeAfterPhoto[];
  
  // Financeiro
  payments: Payment[];
  
  // UI State
  sidebarOpen: boolean;
  loading: boolean;
  
  // Actions - Pacientes
  setPatients: (patients: Patient[]) => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  setSelectedPatient: (patient: Patient | null) => void;
  
  // Actions - Agendamentos
  setAppointments: (appointments: Appointment[]) => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
  setSelectedDate: (date: Date) => void;
  setViewMode: (mode: 'day' | 'week' | 'month') => void;
  
  // Actions - Prontuário
  setMedicalRecords: (records: MedicalRecord[]) => void;
  addMedicalRecord: (record: MedicalRecord) => void;
  updateMedicalRecord: (id: string, record: Partial<MedicalRecord>) => void;
  deleteMedicalRecord: (id: string) => void;
  
  setBeforeAfterPhotos: (photos: BeforeAfterPhoto[]) => void;
  addBeforeAfterPhoto: (photo: BeforeAfterPhoto) => void;
  updateBeforeAfterPhoto: (id: string, photo: Partial<BeforeAfterPhoto>) => void;
  deleteBeforeAfterPhoto: (id: string) => void;
  
  // Actions - Financeiro
  setPayments: (payments: Payment[]) => void;
  addPayment: (payment: Payment) => void;
  updatePayment: (id: string, payment: Partial<Payment>) => void;
  deletePayment: (id: string) => void;
  
  // Actions - UI
  setSidebarOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
}

// Store principal da aplicação
export const useAppStore = create<AppState>((set, get) => ({
  // Estado inicial
  patients: [],
  selectedPatient: null,
  appointments: [],
  selectedDate: new Date(),
  viewMode: 'day',
  medicalRecords: [],
  beforeAfterPhotos: [],
  payments: [],
  sidebarOpen: true,
  loading: false,
  
  // Actions - Pacientes
  setPatients: (patients) => set({ patients }),
  
  addPatient: (patient) => set((state) => ({
    patients: [...state.patients, patient]
  })),
  
  updatePatient: (id, patientUpdate) => set((state) => ({
    patients: state.patients.map(patient => 
      patient.id === id ? { ...patient, ...patientUpdate } : patient
    )
  })),
  
  deletePatient: (id) => set((state) => ({
    patients: state.patients.filter(patient => patient.id !== id),
    selectedPatient: state.selectedPatient?.id === id ? null : state.selectedPatient
  })),
  
  setSelectedPatient: (patient) => set({ selectedPatient: patient }),
  
  // Actions - Agendamentos
  setAppointments: (appointments) => set({ appointments }),
  
  addAppointment: (appointment) => set((state) => ({
    appointments: [...state.appointments, appointment]
  })),
  
  updateAppointment: (id, appointmentUpdate) => set((state) => ({
    appointments: state.appointments.map(appointment => 
      appointment.id === id ? { ...appointment, ...appointmentUpdate } : appointment
    )
  })),
  
  deleteAppointment: (id) => set((state) => ({
    appointments: state.appointments.filter(appointment => appointment.id !== id)
  })),
  
  setSelectedDate: (date) => set({ selectedDate: date }),
  
  setViewMode: (mode) => set({ viewMode: mode }),
  
  // Actions - Prontuário
  setMedicalRecords: (records) => set({ medicalRecords: records }),
  
  addMedicalRecord: (record) => set((state) => ({
    medicalRecords: [...state.medicalRecords, record]
  })),
  
  updateMedicalRecord: (id, recordUpdate) => set((state) => ({
    medicalRecords: state.medicalRecords.map(record => 
      record.id === id ? { ...record, ...recordUpdate } : record
    )
  })),
  
  deleteMedicalRecord: (id) => set((state) => ({
    medicalRecords: state.medicalRecords.filter(record => record.id !== id)
  })),
  
  setBeforeAfterPhotos: (photos) => set({ beforeAfterPhotos: photos }),
  
  addBeforeAfterPhoto: (photo) => set((state) => ({
    beforeAfterPhotos: [...state.beforeAfterPhotos, photo]
  })),
  
  updateBeforeAfterPhoto: (id, photoUpdate) => set((state) => ({
    beforeAfterPhotos: state.beforeAfterPhotos.map(photo => 
      photo.id === id ? { ...photo, ...photoUpdate } : photo
    )
  })),
  
  deleteBeforeAfterPhoto: (id) => set((state) => ({
    beforeAfterPhotos: state.beforeAfterPhotos.filter(photo => photo.id !== id)
  })),
  
  // Actions - Financeiro
  setPayments: (payments) => set({ payments }),
  
  addPayment: (payment) => set((state) => ({
    payments: [...state.payments, payment]
  })),
  
  updatePayment: (id, paymentUpdate) => set((state) => ({
    payments: state.payments.map(payment => 
      payment.id === id ? { ...payment, ...paymentUpdate } : payment
    )
  })),
  
  deletePayment: (id) => set((state) => ({
    payments: state.payments.filter(payment => payment.id !== id)
  })),
  
  // Actions - UI
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  setLoading: (loading) => set({ loading })
}));

// Hooks específicos para cada módulo
export const usePatients = () => {
  const {
    patients,
    selectedPatient,
    setPatients,
    addPatient,
    updatePatient,
    deletePatient,
    setSelectedPatient
  } = useAppStore();
  
  return {
    patients,
    selectedPatient,
    setPatients,
    addPatient,
    updatePatient,
    deletePatient,
    setSelectedPatient
  };
};

export const useAppointments = () => {
  const {
    appointments,
    selectedDate,
    viewMode,
    setAppointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    setSelectedDate,
    setViewMode
  } = useAppStore();
  
  return {
    appointments,
    selectedDate,
    viewMode,
    setAppointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    setSelectedDate,
    setViewMode
  };
};

export const useMedicalRecords = () => {
  const {
    medicalRecords,
    beforeAfterPhotos,
    setMedicalRecords,
    addMedicalRecord,
    updateMedicalRecord,
    deleteMedicalRecord,
    setBeforeAfterPhotos,
    addBeforeAfterPhoto,
    updateBeforeAfterPhoto,
    deleteBeforeAfterPhoto
  } = useAppStore();
  
  return {
    medicalRecords,
    beforeAfterPhotos,
    setMedicalRecords,
    addMedicalRecord,
    updateMedicalRecord,
    deleteMedicalRecord,
    setBeforeAfterPhotos,
    addBeforeAfterPhoto,
    updateBeforeAfterPhoto,
    deleteBeforeAfterPhoto
  };
};

export const usePayments = () => {
  const {
    payments,
    setPayments,
    addPayment,
    updatePayment,
    deletePayment
  } = useAppStore();
  
  return {
    payments,
    setPayments,
    addPayment,
    updatePayment,
    deletePayment
  };
};

export const useUI = () => {
  const {
    sidebarOpen,
    loading,
    setSidebarOpen,
    setLoading
  } = useAppStore();
  
  return {
    sidebarOpen,
    loading,
    setSidebarOpen,
    setLoading
  };
};

// Seletores úteis
export const useAppointmentsByDate = (date: Date) => {
  const { appointments } = useAppStore();
  
  return appointments.filter(appointment => {
    const appointmentDate = new Date(appointment.date);
    return appointmentDate.toDateString() === date.toDateString();
  });
};

export const useMedicalRecordsByPatient = (patientId: string) => {
  const { medicalRecords } = useAppStore();
  
  return medicalRecords.filter(record => record.patientId === patientId);
};

export const useBeforeAfterPhotosByPatient = (patientId: string) => {
  const { beforeAfterPhotos } = useAppStore();
  
  return beforeAfterPhotos.filter(photo => photo.patientId === patientId);
};

export const usePaymentsByPatient = (patientId: string) => {
  const { payments } = useAppStore();
  
  return payments.filter(payment => payment.patientId === patientId);
};

export const usePendingPayments = () => {
  const { payments } = useAppStore();
  
  return payments.filter(payment => payment.status === 'pending' || payment.status === 'overdue');
};

export const useFinancialSummary = () => {
  const { payments } = useAppStore();
  
  const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const totalPaid = payments
    .filter(payment => payment.status === 'paid')
    .reduce((sum, payment) => sum + payment.amount, 0);
  const totalPending = payments
    .filter(payment => payment.status === 'pending')
    .reduce((sum, payment) => sum + payment.amount, 0);
  const totalOverdue = payments
    .filter(payment => payment.status === 'overdue')
    .reduce((sum, payment) => sum + payment.amount, 0);
  
  return {
    totalRevenue,
    totalPaid,
    totalPending,
    totalOverdue,
    totalAppointments: payments.length,
    averageTicket: payments.length > 0 ? totalRevenue / payments.length : 0
  };
};