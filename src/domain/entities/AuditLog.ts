// Domain Entity: AuditLog (Log de Auditoria)
// Registra todas as ações importantes do sistema

export enum AuditAction {
  // Usuários
  USER_CREATED = 'USER_CREATED',
  USER_UPDATED = 'USER_UPDATED',
  USER_ACTIVATED = 'USER_ACTIVATED',
  USER_DEACTIVATED = 'USER_DEACTIVATED',
  
  // Itens
  ITEM_CREATED = 'ITEM_CREATED',
  ITEM_UPDATED = 'ITEM_UPDATED',
  ITEM_ACTIVATED = 'ITEM_ACTIVATED',
  ITEM_DEACTIVATED = 'ITEM_DEACTIVATED',
  
  // Fornecedores
  SUPPLIER_CREATED = 'SUPPLIER_CREATED',
  SUPPLIER_UPDATED = 'SUPPLIER_UPDATED',
  SUPPLIER_ACTIVATED = 'SUPPLIER_ACTIVATED',
  SUPPLIER_DEACTIVATED = 'SUPPLIER_DEACTIVATED',
  
  // Requisições
  REQUISITION_CREATED = 'REQUISITION_CREATED',
  REQUISITION_APPROVED = 'REQUISITION_APPROVED',
  REQUISITION_REJECTED = 'REQUISITION_REJECTED',
  REQUISITION_COMPLETED = 'REQUISITION_COMPLETED',
  
  // Estoque
  STOCK_ENTRY = 'STOCK_ENTRY',
  STOCK_EXIT = 'STOCK_EXIT',
  STOCK_ADJUSTMENT = 'STOCK_ADJUSTMENT',
  
  // Ordens
  SUPPLY_ORDER_GENERATED = 'SUPPLY_ORDER_GENERATED',
  
  // Autenticação
  USER_LOGIN = 'USER_LOGIN',
  USER_LOGOUT = 'USER_LOGOUT'
}

export interface AuditLog {
  id: string;
  action: AuditAction;
  userId: string;
  userName: string;
  entityType: string; // 'User', 'Item', 'Requisition', etc.
  entityId: string;
  details?: Record<string, any>; // Dados adicionais
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

