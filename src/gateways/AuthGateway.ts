// Gateway: Authentication
// Responsável apenas por comunicação de autenticação com o backend

import { apiClient, type ApiResponse } from './config';
import type { UserApiResponse } from './UserGateway';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  // Deve conter os mesmos campos que o adapter espera (UserApiResponse)
  user: UserApiResponse;
}

export interface ValidateTokenResponse {
  valid: boolean;
  user?: UserApiResponse;
}

export class AuthGateway {
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    // json-server (dev/mock): evita chamar /auth/login para não gerar 404 no console
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    const isJsonServer = /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
    if (isJsonServer) {
      return this.loginWithJsonServer(credentials);
    }

    // 1) Tenta o endpoint "real" (para backend futuro)
    try {
      return await apiClient.post<LoginResponse>('/auth/login', credentials);
    } catch (error: any) {
      // 2) Fallback para json-server (que não possui /auth/login)
      // json-server: GET /users?email=... -> retorna array
      if (String(error?.code) !== '404') {
        throw error;
      }

      return this.loginWithJsonServer(credentials);
    }
  }

  private async loginWithJsonServer(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const email = credentials.email.trim().toLowerCase();
    const usersResponse = await apiClient.get<(UserApiResponse & { password?: string })[]>(
      `/users?email=${encodeURIComponent(email)}`
    );

    const userWithPassword = usersResponse.data?.[0];
    if (!userWithPassword || userWithPassword.password !== credentials.password) {
      return {
        success: false,
        message: 'Usuário ou senha inválidos',
        data: undefined as unknown as LoginResponse,
      };
    }

    // Remover password do payload do usuário
    const { password: _pw, ...user } = userWithPassword;

    const token = `mock-token-${user.id}-${Date.now()}`;

    return {
      success: true,
      data: {
        token,
        user: user as UserApiResponse,
      },
    };
  }

  async logout(): Promise<ApiResponse<void>> {
    return apiClient.post<void>('/auth/logout', {});
  }

  async validateToken(): Promise<ApiResponse<ValidateTokenResponse>> {
    return apiClient.get<ValidateTokenResponse>('/auth/validate');
  }

  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    return apiClient.post<{ token: string }>('/auth/refresh', {});
  }
}

export const authGateway = new AuthGateway();
