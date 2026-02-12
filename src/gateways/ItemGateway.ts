// Gateway: Item Management
// Responsável apenas por comunicação de itens licitados com o backend

import { apiClient, type ApiResponse } from './config';

export interface ItemApiResponse {
  id: string;
  code: string;
  description: string;
  category: 'EXPEDIENTE' | 'LIMPEZA' | 'ALIMENTICIOS';
  supplierId: string;
  unitOfMeasure: string;
  unitPrice: number;
  status: 'ACTIVE' | 'INACTIVE';
  minimumStock?: number;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

export interface CreateItemRequest {
  code: string;
  description: string;
  category: 'EXPEDIENTE' | 'LIMPEZA' | 'ALIMENTICIOS';
  supplierId: string;
  unitOfMeasure: string;
  unitPrice: number;
  minimumStock?: number;
  status?: 'ACTIVE' | 'INACTIVE';
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
}

export interface UpdateItemRequest {
  code?: string;
  description?: string;
  category?: 'EXPEDIENTE' | 'LIMPEZA' | 'ALIMENTICIOS';
  supplierId?: string;
  unitOfMeasure?: string;
  unitPrice?: number;
  status?: 'ACTIVE' | 'INACTIVE';
  minimumStock?: number;
  updatedAt?: string;
}

export class ItemGateway {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  async getAll(): Promise<ApiResponse<ItemApiResponse[]>> {
    return apiClient.get<ItemApiResponse[]>('/items');
  }

  async getById(id: string): Promise<ApiResponse<ItemApiResponse>> {
    return apiClient.get<ItemApiResponse>(`/items/${id}`);
  }

  async getByCategory(category: string): Promise<ApiResponse<ItemApiResponse[]>> {
    return apiClient.get<ItemApiResponse[]>(`/items?category=${category}`);
  }

  async getActive(): Promise<ApiResponse<ItemApiResponse[]>> {
    return apiClient.get<ItemApiResponse[]>('/items?status=ACTIVE');
  }

  async create(data: CreateItemRequest): Promise<ApiResponse<ItemApiResponse>> {
    if (this.isJsonServer()) {
      const now = new Date().toISOString();
      return apiClient.post<ItemApiResponse>('/items', {
        status: 'ACTIVE',
        createdAt: now,
        updatedAt: now,
        ...data,
      });
    }
    return apiClient.post<ItemApiResponse>('/items', data);
  }

  async update(id: string, data: UpdateItemRequest): Promise<ApiResponse<ItemApiResponse>> {
    if (this.isJsonServer()) {
      const current = await this.getById(id);
      const now = new Date().toISOString();
      return apiClient.put<ItemApiResponse>(`/items/${id}`, {
        ...(current.data as ItemApiResponse),
        ...data,
        updatedAt: now,
      });
    }
    return apiClient.put<ItemApiResponse>(`/items/${id}`, data);
  }

  async activate(id: string): Promise<ApiResponse<ItemApiResponse>> {
    if (this.isJsonServer()) {
      return this.update(id, { status: 'ACTIVE' });
    }
    return apiClient.put<ItemApiResponse>(`/items/${id}/activate`, {});
  }

  async deactivate(id: string): Promise<ApiResponse<ItemApiResponse>> {
    if (this.isJsonServer()) {
      return this.update(id, { status: 'INACTIVE' });
    }
    return apiClient.put<ItemApiResponse>(`/items/${id}/deactivate`, {});
  }
}

export const itemGateway = new ItemGateway();
