// Stores - Export central
// Sistema de Gestão de Estoque

export * from './authStore';
export * from './itemStore';
export * from './supplierStore';
export * from './stockStore';
export * from './requisitionStore';
export * from './supplyOrderStore';

// UI Store (mantido do sistema anterior)
import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  loading: boolean;

  setSidebarOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  sidebarCollapsed: false,
  loading: false,

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setLoading: (loading) => set({ loading }),
}));