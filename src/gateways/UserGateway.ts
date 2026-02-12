// Gateway: User Management
// Responsável apenas por comunicação de usuários com o backend

import { apiClient, type ApiResponse } from './config';

export interface UserApiResponse {
  id: string;
  name: string;
  email: string;
  unit: string;
  role: 'ADMIN' | 'USER';
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  unit: string;
  password: string;
  role: 'ADMIN' | 'USER';
  status?: 'ACTIVE' | 'INACTIVE';
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  unit?: string;
  status?: 'ACTIVE' | 'INACTIVE';
  updatedAt?: string;
}

export class UserGateway {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  async getAll(): Promise<ApiResponse<UserApiResponse[]>> {
    return apiClient.get<UserApiResponse[]>('/users');
  }

  async getById(id: string): Promise<ApiResponse<UserApiResponse>> {
    return apiClient.get<UserApiResponse>(`/users/${id}`);
  }

  async create(data: CreateUserRequest): Promise<ApiResponse<UserApiResponse>> {
    if (this.isJsonServer()) {
      const now = new Date().toISOString();
      return apiClient.post<UserApiResponse>('/users', {
        status: 'ACTIVE',
        createdAt: now,
        updatedAt: now,
        ...data,
      });
    }
    return apiClient.post<UserApiResponse>('/users', data);
  }

  async update(id: string, data: UpdateUserRequest): Promise<ApiResponse<UserApiResponse>> {
    if (this.isJsonServer()) {
      const current = await this.getById(id);
      const now = new Date().toISOString();
      return apiClient.put<UserApiResponse>(`/users/${id}`, {
        ...(current.data as UserApiResponse),
        ...data,
        updatedAt: now,
      });
    }
    return apiClient.put<UserApiResponse>(`/users/${id}`, data);
  }

  async activate(id: string): Promise<ApiResponse<UserApiResponse>> {
    if (this.isJsonServer()) {
      return this.update(id, { status: 'ACTIVE' });
    }
    return apiClient.put<UserApiResponse>(`/users/${id}/activate`, {});
  }

  async deactivate(id: string): Promise<ApiResponse<UserApiResponse>> {
    if (this.isJsonServer()) {
      return this.update(id, { status: 'INACTIVE' });
    }
    return apiClient.put<UserApiResponse>(`/users/${id}/deactivate`, {});
  }
}

export const userGateway = new UserGateway();
