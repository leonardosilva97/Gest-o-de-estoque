// Tipos principais do sistema

export interface Patient {
  id: string;
  name: string;
  email?: string;
  phone: string;
  birthDate: Date;
  cpf?: string;
  address?: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  observations?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Professional {
  id: string;
  name: string;
  email: string;
  specialty: string;
  phone?: string;
  isActive: boolean;
  createdAt: Date;
}

export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
  id: string;
  patientId: string;
  professionalId: string;
  date: Date;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  service: string;
  notes?: string;
  price?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  appointmentId?: string;
  date: Date;
  professionalId: string;
  type: 'consultation' | 'procedure' | 'follow_up' | 'emergency';
  chief_complaint?: string;
  history_present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  treatment_plan?: string;
  medications?: string;
  allergies?: string[];
  observations?: string;
  attachments?: {
    id: string;
    filename: string;
    url: string;
    type: 'image' | 'document';
    uploadedAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface BeforeAfterPhoto {
  id: string;
  patientId: string;
  medicalRecordId?: string;
  beforePhoto: {
    url: string;
    filename: string;
    uploadedAt: Date;
  };
  afterPhoto?: {
    url: string;
    filename: string;
    uploadedAt: Date;
  };
  description?: string;
  treatmentDate: Date;
  createdAt: Date;
}

export type PaymentMethod = 'cash' | 'credit_card' | 'debit_card' | 'pix' | 'bank_transfer';
export type PaymentStatus = 'pending' | 'paid' | 'cancelled' | 'refunded';

export interface Payment {
  id: string;
  patientId: string;
  appointmentId?: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  description?: string;
  dueDate?: Date;
  paidAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FinancialReport {
  period: {
    start: Date;
    end: Date;
  };
  totalRevenue: number;
  totalAppointments: number;
  averageTicket: number;
  paymentMethods: {
    method: PaymentMethod;
    amount: number;
    count: number;
  }[];
  dailyRevenue: {
    date: Date;
    amount: number;
    appointments: number;
  }[];
}

export interface DashboardStats {
  todayAppointments: {
    total: number;
    completed: number;
    pending: number;
    cancelled: number;
  };
  todayRevenue: number;
  monthlyRevenue: number;
  activePatients: number;
  upcomingAppointments: Appointment[];
  recentPayments: Payment[];
  alerts: {
    id: string;
    type: 'warning' | 'info' | 'error';
    message: string;
    createdAt: Date;
  }[];
}

// Tipos para formulários
export interface PatientFormData {
  name: string;
  email?: string;
  phone: string;
  birthDate: string;
  cpf?: string;
  address?: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  observations?: string;
}

export interface AppointmentFormData {
  patientId: string;
  professionalId: string;
  date: string;
  startTime: string;
  endTime: string;
  service: string;
  notes?: string;
  price?: number;
}

export interface MedicalRecordFormData {
  patientId: string;
  appointmentId?: string;
  type: 'consultation' | 'procedure' | 'follow_up' | 'emergency';
  chief_complaint?: string;
  history_present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  treatment_plan?: string;
  medications?: string;
  allergies?: string[];
  observations?: string;
}

export interface PaymentFormData {
  patientId: string;
  appointmentId?: string;
  amount: number;
  method: PaymentMethod;
  description?: string;
  dueDate?: string;
  notes?: string;
}

// Tipos para filtros e busca
export interface AppointmentFilters {
  dateRange?: {
    start: Date;
    end: Date;
  };
  status?: AppointmentStatus[];
  professionalId?: string;
  patientId?: string;
}

export interface PaymentFilters {
  dateRange?: {
    start: Date;
    end: Date;
  };
  status?: PaymentStatus[];
  method?: PaymentMethod[];
  patientId?: string;
}

// Tipos para API responses
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  success: boolean;
}