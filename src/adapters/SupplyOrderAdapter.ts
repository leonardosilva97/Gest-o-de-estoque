// Adapter: SupplyOrder
// Normaliza dados da API para entidades do domínio

import type { SupplyOrder, SupplyOrderItem } from '../domain/entities/SupplyOrder';
import type { SupplyOrderApiResponse, SupplyOrderItemApiResponse } from '../gateways/SupplyOrderGateway';

export class SupplyOrderAdapter {
  static itemToDomain(apiResponse: SupplyOrderItemApiResponse): SupplyOrderItem {
    return {
      itemId: apiResponse.itemId,
      itemDescription: apiResponse.itemDescription,
      quantity: apiResponse.quantity,
      unitPrice: apiResponse.unitPrice,
      totalPrice: apiResponse.totalPrice,
    };
  }

  static toDomain(apiResponse: SupplyOrderApiResponse): SupplyOrder {
    return {
      id: apiResponse.id,
      requisitionId: apiResponse.requisitionId,
      supplierId: apiResponse.supplierId,
      supplierName: apiResponse.supplierName,
      requestingUnit: apiResponse.requestingUnit,
      items: apiResponse.items.map(SupplyOrderAdapter.itemToDomain),
      totalValue: apiResponse.totalValue,
      generatedBy: apiResponse.generatedBy,
      generatedByName: apiResponse.generatedByName,
      generatedAt: new Date(apiResponse.generatedAt),
      readonly: apiResponse.readonly,
    };
  }

  static toDomainList(apiResponses: SupplyOrderApiResponse[]): SupplyOrder[] {
    return apiResponses.map((r) => SupplyOrderAdapter.toDomain(r));
  }

  static validate(apiResponse: SupplyOrderApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.requisitionId || !apiResponse.supplierId) {
      console.error('Invalid supply order data from API:', apiResponse);
      return false;
    }

    if (!apiResponse.items || apiResponse.items.length === 0) {
      console.error('Supply order must have at least one item:', apiResponse);
      return false;
    }

    if (apiResponse.totalValue < 0) {
      console.error('Invalid supply order total value:', apiResponse.totalValue);
      return false;
    }

    return true;
  }

  static safeToDomain(apiResponse: SupplyOrderApiResponse): SupplyOrder | null {
    if (!this.validate(apiResponse)) {
      return null;
    }
    return this.toDomain(apiResponse);
  }

  static safeToDomainList(apiResponses: SupplyOrderApiResponse[]): SupplyOrder[] {
    return apiResponses
      .filter((r) => SupplyOrderAdapter.validate(r))
      .map((r) => SupplyOrderAdapter.toDomain(r));
  }
}
