// Store: Requisitions
// Gerencia estado de requisições

import { create } from 'zustand';
import type { Requisition } from '../domain/entities/Requisition';

interface RequisitionState {
  requisitions: Requisition[];
  selectedRequisition: Requisition | null;
  isLoading: boolean;

  // Actions
  setRequisitions: (requisitions: Requisition[]) => void;
  addRequisition: (requisition: Requisition) => void;
  updateRequisition: (id: string, requisition: Partial<Requisition>) => void;
  removeRequisition: (id: string) => void;
  setSelectedRequisition: (requisition: Requisition | null) => void;
  setLoading: (loading: boolean) => void;

  // Getters
  getRequisitionById: (id: string) => Requisition | undefined;
  getPendingRequisitions: () => Requisition[];
  getRequisitionsByStatus: (status: string) => Requisition[];
  getRequisitionsByUser: (userId: string) => Requisition[];
}

export const useRequisitionStore = create<RequisitionState>((set, get) => ({
  requisitions: [],
  selectedRequisition: null,
  isLoading: false,

  setRequisitions: (requisitions) => set({ requisitions }),

  addRequisition: (requisition) => set((state) => ({
    requisitions: [requisition, ...state.requisitions]
  })),

  updateRequisition: (id, requisitionUpdate) => set((state) => ({
    requisitions: state.requisitions.map(requisition =>
      requisition.id === id ? { ...requisition, ...requisitionUpdate } : requisition
    )
  })),

  removeRequisition: (id) => set((state) => ({
    requisitions: state.requisitions.filter(requisition => requisition.id !== id)
  })),

  setSelectedRequisition: (requisition) => set({ selectedRequisition: requisition }),

  setLoading: (loading) => set({ isLoading: loading }),

  getRequisitionById: (id) => get().requisitions.find(req => req.id === id),

  getPendingRequisitions: () => get().requisitions.filter(req => req.status === 'PENDING'),

  getRequisitionsByStatus: (status) => get().requisitions.filter(req => req.status === status),

  getRequisitionsByUser: (userId) => get().requisitions.filter(req => req.requestingUserId === userId),
}));

