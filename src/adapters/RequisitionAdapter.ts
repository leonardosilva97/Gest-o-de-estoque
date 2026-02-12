// Adapter: Requisition
// Normaliza dados da API para entidades do domínio

import type { Requisition, RequisitionItem } from '../domain/entities/Requisition';
import { RequisitionStatus } from '../domain/entities/Requisition';
import type { RequisitionApiResponse, RequisitionItemApiResponse } from '../gateways/RequisitionGateway';

export class RequisitionAdapter {
  static itemToDomain(apiResponse: RequisitionItemApiResponse): RequisitionItem {
    return {
      itemId: apiResponse.itemId,
      itemDescription: apiResponse.itemDescription,
      quantity: apiResponse.quantity,
      unitPrice: apiResponse.unitPrice,
      totalPrice: apiResponse.totalPrice,
    };
  }

  static toDomain(apiResponse: RequisitionApiResponse): Requisition {
    return {
      id: apiResponse.id,
      requestingUnit: apiResponse.requestingUnit,
      requestingUserId: apiResponse.requestingUserId,
      requestingUserName: apiResponse.requestingUserName,
      category: apiResponse.category,
      items: apiResponse.items.map(RequisitionAdapter.itemToDomain),
      observations: apiResponse.observations,
      status: apiResponse.status as RequisitionStatus,
      createdAt: new Date(apiResponse.createdAt),
      updatedAt: new Date(apiResponse.updatedAt),
      reviewedBy: apiResponse.reviewedBy,
      reviewedByName: apiResponse.reviewedByName,
      reviewedAt: apiResponse.reviewedAt ? new Date(apiResponse.reviewedAt) : undefined,
      rejectionReason: apiResponse.rejectionReason,
    };
  }

  static toDomainList(apiResponses: RequisitionApiResponse[]): Requisition[] {
    return apiResponses.map((r) => RequisitionAdapter.toDomain(r));
  }

  static validate(apiResponse: RequisitionApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.requestingUnit || !apiResponse.requestingUserId) {
      console.error('Invalid requisition data from API:', apiResponse);
      return false;
    }

    if (!apiResponse.items || apiResponse.items.length === 0) {
      console.error('Requisition must have at least one item:', apiResponse);
      return false;
    }

    const validStatuses = ['PENDING', 'APPROVED', 'REJECTED', 'IN_PROGRESS', 'COMPLETED'];
    if (!validStatuses.includes(apiResponse.status)) {
      console.error('Invalid requisition status from API:', apiResponse.status);
      return false;
    }

    // Se rejeitada, deve ter motivo
    if (apiResponse.status === 'REJECTED' && !apiResponse.rejectionReason) {
      console.error('Rejected requisition must have a reason:', apiResponse);
      return false;
    }

    return true;
  }

  static safeToDomain(apiResponse: RequisitionApiResponse): Requisition | null {
    if (!this.validate(apiResponse)) {
      return null;
    }
    return this.toDomain(apiResponse);
  }

  static safeToDomainList(apiResponses: RequisitionApiResponse[]): Requisition[] {
    return apiResponses
      .filter((r) => RequisitionAdapter.validate(r))
      .map((r) => RequisitionAdapter.toDomain(r));
  }
}
