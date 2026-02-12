// Gateway: Supplier Management
// Responsável apenas por comunicação de fornecedores com o backend

import { apiClient, type ApiResponse } from './config';

export interface SupplierApiResponse {
  id: string;
  companyName: string;
  cnpj: string;
  contact: string;
  category: 'EXPEDIENTE' | 'LIMPEZA' | 'ALIMENTICIOS';
  contractStart: string;
  contractEnd: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

export interface CreateSupplierRequest {
  companyName: string;
  cnpj: string;
  contact: string;
  category: 'EXPEDIENTE' | 'LIMPEZA' | 'ALIMENTICIOS';
  contractStart: string;
  contractEnd: string;
  status?: 'ACTIVE' | 'INACTIVE';
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
}

export interface UpdateSupplierRequest {
  companyName?: string;
  cnpj?: string;
  contact?: string;
  category?: 'EXPEDIENTE' | 'LIMPEZA' | 'ALIMENTICIOS';
  contractStart?: string;
  contractEnd?: string;
  status?: 'ACTIVE' | 'INACTIVE';
  updatedAt?: string;
}

export class SupplierGateway {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  async getAll(): Promise<ApiResponse<SupplierApiResponse[]>> {
    return apiClient.get<SupplierApiResponse[]>('/suppliers');
  }

  async getById(id: string): Promise<ApiResponse<SupplierApiResponse>> {
    return apiClient.get<SupplierApiResponse>(`/suppliers/${id}`);
  }

  async getByCategory(category: string): Promise<ApiResponse<SupplierApiResponse[]>> {
    return apiClient.get<SupplierApiResponse[]>(`/suppliers?category=${category}`);
  }

  async getActive(): Promise<ApiResponse<SupplierApiResponse[]>> {
    return apiClient.get<SupplierApiResponse[]>('/suppliers?status=ACTIVE');
  }

  async create(data: CreateSupplierRequest): Promise<ApiResponse<SupplierApiResponse>> {
    if (this.isJsonServer()) {
      const now = new Date().toISOString();
      return apiClient.post<SupplierApiResponse>('/suppliers', {
        status: 'ACTIVE',
        createdAt: now,
        updatedAt: now,
        ...data,
      });
    }
    return apiClient.post<SupplierApiResponse>('/suppliers', data);
  }

  async update(id: string, data: UpdateSupplierRequest): Promise<ApiResponse<SupplierApiResponse>> {
    if (this.isJsonServer()) {
      const current = await this.getById(id);
      const now = new Date().toISOString();
      return apiClient.put<SupplierApiResponse>(`/suppliers/${id}`, {
        ...(current.data as SupplierApiResponse),
        ...data,
        updatedAt: now,
      });
    }
    return apiClient.put<SupplierApiResponse>(`/suppliers/${id}`, data);
  }

  async activate(id: string): Promise<ApiResponse<SupplierApiResponse>> {
    if (this.isJsonServer()) {
      return this.update(id, { status: 'ACTIVE' });
    }
    return apiClient.put<SupplierApiResponse>(`/suppliers/${id}/activate`, {});
  }

  async deactivate(id: string): Promise<ApiResponse<SupplierApiResponse>> {
    if (this.isJsonServer()) {
      return this.update(id, { status: 'INACTIVE' });
    }
    return apiClient.put<SupplierApiResponse>(`/suppliers/${id}/deactivate`, {});
  }
}

export const supplierGateway = new SupplierGateway();
