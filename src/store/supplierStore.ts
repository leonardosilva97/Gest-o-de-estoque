// Store: Supplier Management
// Manages supplier list state

import { create } from 'zustand';
import type { Supplier } from '../domain/entities/Supplier';

interface SupplierStoreState {
  suppliers: Supplier[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setSuppliers: (suppliers: Supplier[]) => void;
  addSupplier: (supplier: Supplier) => void;
  updateSupplier: (supplier: Supplier) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useSupplierStore = create<SupplierStoreState>((set) => ({
  suppliers: [],
  isLoading: false,
  error: null,

  setSuppliers: (suppliers) => set({ suppliers }),

  addSupplier: (supplier) => set((state) => ({
    suppliers: [...state.suppliers, supplier]
  })),

  updateSupplier: (supplier) => set((state) => ({
    suppliers: state.suppliers.map(s => s.id === supplier.id ? supplier : s)
  })),

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),
}));
