// Use Case: Logout
// Regra de negócio: Deslogar usuário e limpar token

import { authGateway } from '../../gateways/AuthGateway';
import { apiClient } from '../../gateways/config';

export interface LogoutOutput {
  success: boolean;
  error?: string;
}

export class LogoutUseCase {
  async execute(): Promise<LogoutOutput> {
    try {
      // Chamar gateway para invalidar token no backend
      await authGateway.logout();

      // Limpar token local
      apiClient.clearToken();

      return {
        success: true,
      };
    } catch (error: any) {
      // Mesmo com erro, limpar token local
      apiClient.clearToken();
      
      return {
        success: true, // Sempre retorna sucesso pois limpou localmente
      };
    }
  }
}

export const logoutUseCase = new LogoutUseCase();

