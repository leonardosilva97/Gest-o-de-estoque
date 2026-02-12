// Store: Stock
// Gerencia estado de estoque

import { create } from 'zustand';
import type { StockBalance, StockMovement, StockAlert } from '../domain/entities/Stock';

interface StockState {
  balances: StockBalance[];
  movements: StockMovement[];
  alerts: StockAlert[];
  isLoading: boolean;

  // Actions
  setBalances: (balances: StockBalance[]) => void;
  setMovements: (movements: StockMovement[]) => void;
  setAlerts: (alerts: StockAlert[]) => void;
  addMovement: (movement: StockMovement) => void;
  updateBalance: (itemId: string, balance: Partial<StockBalance>) => void;
  setLoading: (loading: boolean) => void;

  // Getters
  getBalanceByItem: (itemId: string) => StockBalance | undefined;
  getMovementsByItem: (itemId: string) => StockMovement[];
  getCriticalStock: () => StockAlert[];
}

export const useStockStore = create<StockState>((set, get) => ({
  balances: [],
  movements: [],
  alerts: [],
  isLoading: false,

  setBalances: (balances) => set({ balances }),

  setMovements: (movements) => set({ movements }),

  setAlerts: (alerts) => set({ alerts }),

  addMovement: (movement) => set((state) => ({
    movements: [movement, ...state.movements]
  })),

  updateBalance: (itemId, balanceUpdate) => set((state) => ({
    balances: state.balances.map(balance =>
      balance.itemId === itemId ? { ...balance, ...balanceUpdate } : balance
    )
  })),

  setLoading: (loading) => set({ isLoading: loading }),

  getBalanceByItem: (itemId) => get().balances.find(balance => balance.itemId === itemId),

  getMovementsByItem: (itemId) => get().movements.filter(movement => movement.itemId === itemId),

  getCriticalStock: () => get().alerts,
}));

