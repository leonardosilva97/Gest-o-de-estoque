// Domain Entity: Item (Item Licitado)
// Representa um item que pode ser requisitado

export enum ItemCategory {
  EXPEDIENTE = 'EXPEDIENTE',
  LIMPEZA = 'LIMPEZA',
  ALIMENTICIOS = 'ALIMENTICIOS'
}

export enum ItemStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export enum UnitOfMeasure {
  UNIDADE = 'UNIDADE',
  CAIXA = 'CAIXA',
  PACOTE = 'PACOTE',
  LITRO = 'LITRO',
  KILO = 'KILO',
  METRO = 'METRO',
  RESMA = 'RESMA'
}

export interface Item {
  id: string;
  code: string; // Código do item
  description: string;
  category: ItemCategory;
  supplierId: string; // Fornecedor vinculado
  unitOfMeasure: UnitOfMeasure;
  unitPrice: number; // Valor unitário
  status: ItemStatus;
  minimumStock?: number; // Quantidade mínima para alerta
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
}

export interface CreateItemDTO {
  code: string;
  description: string;
  category: ItemCategory;
  supplierId: string;
  unitOfMeasure: UnitOfMeasure;
  unitPrice: number;
  minimumStock?: number;
}

export interface UpdateItemDTO {
  code?: string;
  description?: string;
  category?: ItemCategory;
  supplierId?: string;
  unitOfMeasure?: UnitOfMeasure;
  unitPrice?: number;
  status?: ItemStatus;
  minimumStock?: number;
}

