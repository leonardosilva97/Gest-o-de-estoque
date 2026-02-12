// Adapter: Supplier
// Normaliza dados da API para entidades do domínio

import type { Supplier } from '../domain/entities/Supplier';
import { SupplierStatus } from '../domain/entities/Supplier';
import { ItemCategory } from '../domain/entities/Item';
import type { SupplierApiResponse } from '../gateways/SupplierGateway';

export class SupplierAdapter {
  static toDomain(apiResponse: SupplierApiResponse): Supplier {
    return {
      id: apiResponse.id,
      companyName: apiResponse.companyName,
      cnpj: apiResponse.cnpj,
      contact: apiResponse.contact,
      category: apiResponse.category as ItemCategory,
      contractStart: new Date(apiResponse.contractStart),
      contractEnd: new Date(apiResponse.contractEnd),
      status: apiResponse.status as SupplierStatus,
      createdAt: new Date(apiResponse.createdAt),
      updatedAt: new Date(apiResponse.updatedAt),
      createdBy: apiResponse.createdBy,
    };
  }

  static toDomainList(apiResponses: SupplierApiResponse[]): Supplier[] {
    return apiResponses.map(this.toDomain);
  }

  static validate(apiResponse: SupplierApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.companyName || !apiResponse.cnpj) {
      console.error('Invalid supplier data from API:', apiResponse);
      return false;
    }

    if (!['EXPEDIENTE', 'LIMPEZA', 'ALIMENTICIOS'].includes(apiResponse.category)) {
      console.error('Invalid supplier category from API:', apiResponse.category);
      return false;
    }

    if (!['ACTIVE', 'INACTIVE'].includes(apiResponse.status)) {
      console.error('Invalid supplier status from API:', apiResponse.status);
      return false;
    }

    return true;
  }

  static safeToDomain(apiResponse: SupplierApiResponse): Supplier | null {
    if (!this.validate(apiResponse)) {
      return null;
    }
    return this.toDomain(apiResponse);
  }

  static safeToDomainList(apiResponses: SupplierApiResponse[]): Supplier[] {
    return apiResponses
      .filter(this.validate)
      .map(this.toDomain);
  }
}
