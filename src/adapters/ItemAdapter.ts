// Adapter: Item
// Normaliza dados da API para entidades do domínio

import type { Item } from '../domain/entities/Item';
import { ItemCategory, ItemStatus, UnitOfMeasure } from '../domain/entities/Item';
import type { ItemApiResponse } from '../gateways/ItemGateway';

export class ItemAdapter {
  static toDomain(apiResponse: ItemApiResponse): Item {
    return {
      id: apiResponse.id,
      code: apiResponse.code,
      description: apiResponse.description,
      category: apiResponse.category as ItemCategory,
      supplierId: apiResponse.supplierId,
      unitOfMeasure: apiResponse.unitOfMeasure as UnitOfMeasure,
      unitPrice: apiResponse.unitPrice,
      status: apiResponse.status as ItemStatus,
      minimumStock: apiResponse.minimumStock,
      createdAt: new Date(apiResponse.createdAt),
      updatedAt: new Date(apiResponse.updatedAt),
      createdBy: apiResponse.createdBy,
    };
  }

  static toDomainList(apiResponses: ItemApiResponse[]): Item[] {
    return apiResponses.map(this.toDomain);
  }

  static validate(apiResponse: ItemApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.code || !apiResponse.description) {
      console.error('Invalid item data from API:', apiResponse);
      return false;
    }

    if (!['EXPEDIENTE', 'LIMPEZA', 'ALIMENTICIOS'].includes(apiResponse.category)) {
      console.error('Invalid item category from API:', apiResponse.category);
      return false;
    }

    if (!['ACTIVE', 'INACTIVE'].includes(apiResponse.status)) {
      console.error('Invalid item status from API:', apiResponse.status);
      return false;
    }

    if (apiResponse.unitPrice < 0) {
      console.error('Invalid item price from API:', apiResponse.unitPrice);
      return false;
    }

    return true;
  }

  static safeToDomain(apiResponse: ItemApiResponse): Item | null {
    if (!this.validate(apiResponse)) {
      return null;
    }
    return this.toDomain(apiResponse);
  }

  static safeToDomainList(apiResponses: ItemApiResponse[]): Item[] {
    return apiResponses
      .filter(this.validate)
      .map(this.toDomain);
  }
}
