// Domain Entity: Supplier (Fornecedor)
// Representa um fornecedor vinculado a uma categoria

import { ItemCategory } from './Item';

export enum SupplierStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface Supplier {
  id: string;
  companyName: string; // Razão social
  cnpj: string;
  contact: string; // Telefone/Email
  category: ItemCategory; // Fornecedor vinculado a apenas uma categoria
  contractStart: Date;
  contractEnd: Date;
  status: SupplierStatus;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
}

export interface CreateSupplierDTO {
  companyName: string;
  cnpj: string;
  contact: string;
  category: ItemCategory;
  contractStart: Date;
  contractEnd: Date;
}

export interface UpdateSupplierDTO {
  companyName?: string;
  cnpj?: string;
  contact?: string;
  category?: ItemCategory;
  contractStart?: Date;
  contractEnd?: Date;
  status?: SupplierStatus;
}

