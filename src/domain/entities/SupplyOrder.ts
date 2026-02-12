// Domain Entity: SupplyOrder (Ordem de Fornecimento)
// Gerada automaticamente após aprovação de requisição

export interface SupplyOrderItem {
  itemId: string;
  itemDescription: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface SupplyOrder {
  id: string;
  requisitionId: string; // Requisição que originou
  supplierId: string;
  supplierName: string;
  requestingUnit: string;
  items: SupplyOrderItem[];
  totalValue: number;
  generatedBy: string; // ID do admin que gerou
  generatedByName?: string;
  generatedAt: Date;
  
  // Documento imutável
  readonly: boolean;
}

export interface GenerateSupplyOrderDTO {
  requisitionId: string;
}

