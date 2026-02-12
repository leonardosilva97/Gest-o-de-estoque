// Store: Supply Orders
// Gerencia estado de ordens de fornecimento

import { create } from 'zustand';
import type { SupplyOrder } from '../domain/entities/SupplyOrder';

interface SupplyOrderState {
  supplyOrders: SupplyOrder[];
  selectedSupplyOrder: SupplyOrder | null;
  isLoading: boolean;

  // Actions
  setSupplyOrders: (supplyOrders: SupplyOrder[]) => void;
  addSupplyOrder: (supplyOrder: SupplyOrder) => void;
  setSelectedSupplyOrder: (supplyOrder: SupplyOrder | null) => void;
  setLoading: (loading: boolean) => void;

  // Getters
  getSupplyOrderById: (id: string) => SupplyOrder | undefined;
  getSupplyOrdersByRequisition: (requisitionId: string) => SupplyOrder[];
  getSupplyOrdersBySupplier: (supplierId: string) => SupplyOrder[];
}

export const useSupplyOrderStore = create<SupplyOrderState>((set, get) => ({
  supplyOrders: [],
  selectedSupplyOrder: null,
  isLoading: false,

  setSupplyOrders: (supplyOrders) => set({ supplyOrders }),

  addSupplyOrder: (supplyOrder) => set((state) => ({
    supplyOrders: [supplyOrder, ...state.supplyOrders]
  })),

  setSelectedSupplyOrder: (supplyOrder) => set({ selectedSupplyOrder: supplyOrder }),

  setLoading: (loading) => set({ isLoading: loading }),

  getSupplyOrderById: (id) => get().supplyOrders.find(order => order.id === id),

  getSupplyOrdersByRequisition: (requisitionId) =>
    get().supplyOrders.filter(order => order.requisitionId === requisitionId),

  getSupplyOrdersBySupplier: (supplierId) =>
    get().supplyOrders.filter(order => order.supplierId === supplierId),
}));

