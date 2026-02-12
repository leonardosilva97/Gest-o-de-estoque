// Gateway: Requisition Management
// Responsável apenas por comunicação de requisições com o backend

import { apiClient, type ApiResponse } from './config';

export interface RequisitionItemApiResponse {
  itemId: string;
  itemDescription?: string;
  quantity: number;
  unitPrice?: number;
  totalPrice?: number;
}

export interface RequisitionApiResponse {
  id: string;
  requestingUnit: string;
  requestingUserId: string;
  requestingUserName?: string;
  category: string;
  items: RequisitionItemApiResponse[];
  observations?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'IN_PROGRESS' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  rejectionReason?: string;
}

export interface CreateRequisitionRequest {
  requestingUnit: string;
  requestingUserId: string;
  requestingUserName?: string;
  category: string;
  items: Array<{
    itemId: string;
    quantity: number;
    itemDescription?: string;
    unitPrice?: number;
    totalPrice?: number;
  }>;
  observations?: string;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'IN_PROGRESS' | 'COMPLETED';
  createdAt?: string;
  updatedAt?: string;
  reviewedBy?: string | null;
  reviewedByName?: string | null;
  reviewedAt?: string | null;
  rejectionReason?: string | null;
}

export interface ApproveRequisitionRequest {
  requisitionId: string;
  reviewedBy?: string;
  reviewedByName?: string;
}

export interface RejectRequisitionRequest {
  requisitionId: string;
  rejectionReason: string;
  reviewedBy?: string;
  reviewedByName?: string;
}

export class RequisitionGateway {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  // Listar
  async getAll(): Promise<ApiResponse<RequisitionApiResponse[]>> {
    return apiClient.get<RequisitionApiResponse[]>('/requisitions');
  }

  async getById(id: string): Promise<ApiResponse<RequisitionApiResponse>> {
    return apiClient.get<RequisitionApiResponse>(`/requisitions/${id}`);
  }

  async getByUser(userId: string): Promise<ApiResponse<RequisitionApiResponse[]>> {
    // json-server data uses `requestingUserId`
    return apiClient.get<RequisitionApiResponse[]>(`/requisitions?requestingUserId=${encodeURIComponent(userId)}`);
  }

  async getByStatus(status: string): Promise<ApiResponse<RequisitionApiResponse[]>> {
    return apiClient.get<RequisitionApiResponse[]>(`/requisitions?status=${status}`);
  }

  async getByPeriod(startDate: string, endDate: string): Promise<ApiResponse<RequisitionApiResponse[]>> {
    return apiClient.get<RequisitionApiResponse[]>(`/requisitions?startDate=${startDate}&endDate=${endDate}`);
  }

  // Criar
  async create(data: CreateRequisitionRequest): Promise<ApiResponse<RequisitionApiResponse>> {
    if (this.isJsonServer()) {
      const now = new Date().toISOString();
      return apiClient.post<RequisitionApiResponse>('/requisitions', {
        status: 'PENDING',
        createdAt: now,
        updatedAt: now,
        reviewedBy: null,
        reviewedByName: null,
        reviewedAt: null,
        rejectionReason: null,
        ...data,
      });
    }
    return apiClient.post<RequisitionApiResponse>('/requisitions', data);
  }

  // Aprovar
  async approve(
    requisitionId: string,
    meta?: { reviewedBy?: string; reviewedByName?: string }
  ): Promise<ApiResponse<RequisitionApiResponse>> {
    if (this.isJsonServer()) {
      const current = await this.getById(requisitionId);
      const now = new Date().toISOString();
      return apiClient.put<RequisitionApiResponse>(`/requisitions/${requisitionId}`, {
        ...(current.data as RequisitionApiResponse),
        status: 'APPROVED',
        reviewedBy: meta?.reviewedBy ?? (current.data as any)?.reviewedBy ?? null,
        reviewedByName: meta?.reviewedByName ?? (current.data as any)?.reviewedByName ?? null,
        reviewedAt: now,
        updatedAt: now,
        rejectionReason: null,
      });
    }
    return apiClient.put<RequisitionApiResponse>(`/requisitions/${requisitionId}/approve`, {});
  }

  // Reprovar
  async reject(
    requisitionId: string,
    rejectionReason: string,
    meta?: { reviewedBy?: string; reviewedByName?: string }
  ): Promise<ApiResponse<RequisitionApiResponse>> {
    if (this.isJsonServer()) {
      const current = await this.getById(requisitionId);
      const now = new Date().toISOString();
      return apiClient.put<RequisitionApiResponse>(`/requisitions/${requisitionId}`, {
        ...(current.data as RequisitionApiResponse),
        status: 'REJECTED',
        reviewedBy: meta?.reviewedBy ?? (current.data as any)?.reviewedBy ?? null,
        reviewedByName: meta?.reviewedByName ?? (current.data as any)?.reviewedByName ?? null,
        reviewedAt: now,
        updatedAt: now,
        rejectionReason,
      });
    }
    return apiClient.put<RequisitionApiResponse>(`/requisitions/${requisitionId}/reject`, { rejectionReason });
  }

  // Marcar como concluída
  async complete(requisitionId: string): Promise<ApiResponse<RequisitionApiResponse>> {
    if (this.isJsonServer()) {
      const current = await this.getById(requisitionId);
      const now = new Date().toISOString();
      return apiClient.put<RequisitionApiResponse>(`/requisitions/${requisitionId}`, {
        ...(current.data as RequisitionApiResponse),
        status: 'COMPLETED',
        updatedAt: now,
      });
    }
    return apiClient.put<RequisitionApiResponse>(`/requisitions/${requisitionId}/complete`, {});
  }
}

export const requisitionGateway = new RequisitionGateway();
