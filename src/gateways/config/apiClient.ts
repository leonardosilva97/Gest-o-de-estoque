// API Client Configuration
// Configuração base para comunicação com o backend

import type { ApiResponse, ApiError } from './types';

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor() {
    // Compat: aceita VITE_API_BASE_URL (preferencial) e VITE_API_URL (README legado)
    this.baseURL =
      import.meta.env.VITE_API_BASE_URL ||
      import.meta.env.VITE_API_URL ||
      'http://localhost:3000/api';
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('auth_token');
    }
    return this.token;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  private async parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
    // json-server retorna o payload “cru” (array/objeto) sem envelope.
    // O backend real pode retornar no formato { success, data, message }.
    const text = await response.text();
    if (!text) {
      return { success: true, data: undefined as unknown as T };
    }

    let json: any;
    try {
      json = JSON.parse(text);
    } catch {
      // fallback: texto simples
      return { success: true, data: text as unknown as T };
    }

    if (
      json &&
      typeof json === 'object' &&
      'success' in json &&
      'data' in json
    ) {
      return json as ApiResponse<T>;
    }

    return { success: true, data: json as T };
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'GET',
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw await this.handleError(response);
      }

      return await this.parseResponse<T>(response);
    } catch (error) {
      throw await this.handleError(error);
    }
  }

  async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw await this.handleError(response);
      }

      return await this.parseResponse<T>(response);
    } catch (error) {
      throw await this.handleError(error);
    }
  }

  async put<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw await this.handleError(response);
      }

      return await this.parseResponse<T>(response);
    } catch (error) {
      throw await this.handleError(error);
    }
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'DELETE',
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw await this.handleError(response);
      }

      return await this.parseResponse<T>(response);
    } catch (error) {
			throw await this.handleError(error);
    }
  }

  private async handleError(error: any): Promise<ApiError> {
		// Se o erro já está no formato normalizado (ApiError), não “re-embala”.
		// Isso é importante porque os métodos (get/post/...) já convertem Response -> ApiError
		// e relançam no catch.
		if (
			error &&
			typeof error === 'object' &&
			typeof (error as any).message === 'string' &&
			typeof (error as any).code === 'string'
		) {
			return error as ApiError;
		}

    if (error instanceof Response) {
			const errorData = await error
				.clone()
				.json()
				.catch(async () => {
					const text = await error.text().catch(() => '');
					return { message: text };
				});
      return {
				message:
					errorData.message ||
					error.statusText ||
					`Erro na comunicação com o servidor (HTTP ${error.status})`,
				code: errorData.code || error.status.toString(),
        details: errorData.details,
      };
    }

    return {
			message: error?.message || 'Erro desconhecido',
			code: typeof error?.code === 'string' ? error.code : 'UNKNOWN_ERROR',
    };
  }
}

export const apiClient = new ApiClient();
