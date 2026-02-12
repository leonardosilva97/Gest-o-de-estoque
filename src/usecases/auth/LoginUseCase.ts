// Use Case: Login
// Regra de negócio: Autenticar usuário e armazenar token

import { authGateway } from '../../gateways/AuthGateway';
import { UserAdapter } from '../../adapters/UserAdapter';
import { apiClient } from '../../gateways/config';
import type { User } from '../../domain/entities/User';

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginOutput {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export class LoginUseCase {
  async execute(input: LoginInput): Promise<LoginOutput> {
    try {
      // Validações
      if (!input.email || !input.password) {
        return {
          success: false,
          error: 'E-mail e senha são obrigatórios',
        };
      }

      if (!this.isValidEmail(input.email)) {
        return {
          success: false,
          error: 'E-mail inválido',
        };
      }

      // Chamar gateway
      const response = await authGateway.login({
        email: input.email,
        password: input.password,
      });

      if (!response.success || !response.data) {
        return {
          success: false,
          error: response.message || 'Erro ao fazer login',
        };
      }

      // Armazenar token
      apiClient.setToken(response.data.token);

      // Normalizar usuário através do adapter
      const user = UserAdapter.safeToDomain(response.data.user);

      if (!user) {
        return {
          success: false,
          error: 'Dados de usuário inválidos',
        };
      }

      // Verificar se usuário está ativo
      if (user.status === 'INACTIVE') {
        apiClient.clearToken();
        return {
          success: false,
          error: 'Usuário inativo. Entre em contato com o administrador.',
        };
      }

      return {
        success: true,
        user,
        token: response.data.token,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erro ao fazer login',
      };
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

export const loginUseCase = new LoginUseCase();

