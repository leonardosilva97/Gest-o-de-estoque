// Domain Entity: Stock (Estoque)
// Representa o controle de estoque consolidado

export enum StockMovementType {
  ENTRY = 'ENTRY', // Entrada
  EXIT = 'EXIT', // Saída
  ADJUSTMENT = 'ADJUSTMENT' // Ajuste (perdas, avarias, correções)
}

export interface StockBalance {
  id: string;
  itemId: string;
  quantity: number; // Saldo atual
  minimumQuantity?: number; // Quantidade mínima
  lastMovementAt: Date;
  updatedAt: Date;
}

export interface StockMovement {
  id: string;
  itemId: string;
  type: StockMovementType;
  quantity: number;
  balanceBefore: number; // Saldo antes da movimentação
  balanceAfter: number; // Saldo depois da movimentação
  reason: string; // Motivo da movimentação
  requisitionId?: string; // Vinculado a requisição (se for saída)
  userId: string; // Usuário responsável
  createdAt: Date;
}

export interface RegisterStockEntryDTO {
  itemId: string;
  quantity: number;
  reason: string;
}

export interface RegisterStockAdjustmentDTO {
  itemId: string;
  quantity: number; // Pode ser positivo ou negativo
  reason: string;
}

// Para alertas de estoque crítico
export interface StockAlert {
  itemId: string;
  itemDescription: string;
  currentQuantity: number;
  minimumQuantity: number;
  difference: number;
}

