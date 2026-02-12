// Gateway: Audit Log
// Responsável apenas por comunicação de logs de auditoria com o backend

import { apiClient, type ApiResponse } from './config';

export interface AuditLogApiResponse {
  id: string;
  action: string;
  userId: string;
  userName: string;
  entityType: string;
  entityId: string;
  details?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

export class AuditGateway {
  async getAll(): Promise<ApiResponse<AuditLogApiResponse[]>> {
    return apiClient.get<AuditLogApiResponse[]>('/audit-logs');
  }

  async getByUser(userId: string): Promise<ApiResponse<AuditLogApiResponse[]>> {
    return apiClient.get<AuditLogApiResponse[]>(`/audit-logs?userId=${userId}`);
  }

  async getByEntity(entityType: string, entityId: string): Promise<ApiResponse<AuditLogApiResponse[]>> {
    return apiClient.get<AuditLogApiResponse[]>(`/audit-logs?entityType=${entityType}&entityId=${entityId}`);
  }

  async getByPeriod(startDate: string, endDate: string): Promise<ApiResponse<AuditLogApiResponse[]>> {
    return apiClient.get<AuditLogApiResponse[]>(`/audit-logs?startDate=${startDate}&endDate=${endDate}`);
  }

  async getByAction(action: string): Promise<ApiResponse<AuditLogApiResponse[]>> {
    return apiClient.get<AuditLogApiResponse[]>(`/audit-logs?action=${action}`);
  }
}

export const auditGateway = new AuditGateway();

