// Domain Entity: Requisition (Requisição de Materiais)
// Representa uma requisição feita por um usuário

export enum RequisitionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED'
}

export interface RequisitionItem {
  itemId: string;
  itemDescription?: string; // Para exibição
  quantity: number;
  unitPrice?: number; // Para cálculo de valor total
  totalPrice?: number;
}

export interface Requisition {
  id: string;
  requestingUnit: string; // Unidade solicitante
  requestingUserId: string; // Usuário que criou
  requestingUserName?: string; // Para exibição
  category: string; // Categoria dos itens
  items: RequisitionItem[];
  observations?: string;
  status: RequisitionStatus;
  createdAt: Date;
  updatedAt: Date;
  
  // Campos de aprovação/reprovação
  reviewedBy?: string; // ID do admin que aprovou/reprovou
  reviewedByName?: string; // Nome do admin
  reviewedAt?: Date;
  rejectionReason?: string; // Obrigatório se status = REJECTED
}

export interface CreateRequisitionDTO {
  requestingUnit: string;
  category: string;
  items: Array<{
    itemId: string;
    quantity: number;
  }>;
  observations?: string;
}

export interface ApproveRequisitionDTO {
  requisitionId: string;
}

export interface RejectRequisitionDTO {
  requisitionId: string;
  rejectionReason: string;
}

