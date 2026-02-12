// Adapter: AuditLog
// Normaliza dados da API para entidades do domínio

import type { AuditLog } from '../domain/entities/AuditLog';
import { AuditAction } from '../domain/entities/AuditLog';
import type { AuditLogApiResponse } from '../gateways/AuditGateway';

export class AuditAdapter {
  static toDomain(apiResponse: AuditLogApiResponse): AuditLog {
    return {
      id: apiResponse.id,
      action: apiResponse.action as AuditAction,
      userId: apiResponse.userId,
      userName: apiResponse.userName,
      entityType: apiResponse.entityType,
      entityId: apiResponse.entityId,
      details: apiResponse.details,
      ipAddress: apiResponse.ipAddress,
      userAgent: apiResponse.userAgent,
      createdAt: new Date(apiResponse.createdAt),
    };
  }

  static toDomainList(apiResponses: AuditLogApiResponse[]): AuditLog[] {
    return apiResponses.map(this.toDomain);
  }

  static validate(apiResponse: AuditLogApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.action || !apiResponse.userId) {
      console.error('Invalid audit log data from API:', apiResponse);
      return false;
    }

    if (!apiResponse.entityType || !apiResponse.entityId) {
      console.error('Invalid audit log entity data from API:', apiResponse);
      return false;
    }

    return true;
  }

  static safeToDomain(apiResponse: AuditLogApiResponse): AuditLog | null {
    if (!this.validate(apiResponse)) {
      return null;
    }
    return this.toDomain(apiResponse);
  }

  static safeToDomainList(apiResponses: AuditLogApiResponse[]): AuditLog[] {
    return apiResponses
      .filter(this.validate)
      .map(this.toDomain);
  }
}
