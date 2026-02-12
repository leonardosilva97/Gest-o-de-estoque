// Adapter: User
// Normaliza dados da API para entidades do domínio
// OBRIGATÓRIO: Nenhuma tela pode consumir diretamente a resposta da API

import type { User } from '../domain/entities/User';
import { UserRole, UserStatus } from '../domain/entities/User';
import type { UserApiResponse } from '../gateways/UserGateway';

export class UserAdapter {
  static toDomain(apiResponse: UserApiResponse): User {
    return {
      id: apiResponse.id,
      name: apiResponse.name,
      email: apiResponse.email,
      unit: apiResponse.unit,
      role: apiResponse.role as UserRole,
      status: apiResponse.status as UserStatus,
      createdAt: new Date(apiResponse.createdAt),
      updatedAt: new Date(apiResponse.updatedAt),
      createdBy: apiResponse.createdBy,
    };
  }

  static toDomainList(apiResponses: UserApiResponse[]): User[] {
    return apiResponses.map(this.toDomain);
  }

  static validate(apiResponse: UserApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.name || !apiResponse.email || !apiResponse.unit) {
      console.error('Invalid user data from API:', apiResponse);
      return false;
    }

    if (!['ADMIN', 'USER'].includes(apiResponse.role)) {
      console.error('Invalid user role from API:', apiResponse.role);
      return false;
    }

    if (!['ACTIVE', 'INACTIVE'].includes(apiResponse.status)) {
      console.error('Invalid user status from API:', apiResponse.status);
      return false;
    }

    return true;
  }

  static safeToDomain(apiResponse: UserApiResponse): User | null {
    if (!this.validate(apiResponse)) {
      return null;
    }
    return this.toDomain(apiResponse);
  }

  static safeToDomainList(apiResponses: UserApiResponse[]): User[] {
    return apiResponses
      .filter(this.validate)
      .map(this.toDomain);
  }
}

