// Adapter: Stock
// Normaliza dados da API para entidades do domínio

import type { StockBalance, StockMovement, StockAlert } from '../domain/entities/Stock';
import { StockMovementType } from '../domain/entities/Stock';
import type {
  StockBalanceApiResponse,
  StockMovementApiResponse,
  StockAlertApiResponse
} from '../gateways/StockGateway';

export class StockAdapter {
  static balanceToDomain(apiResponse: StockBalanceApiResponse): StockBalance {
    return {
      id: apiResponse.id,
      itemId: apiResponse.itemId,
      quantity: apiResponse.quantity,
      minimumQuantity: apiResponse.minimumQuantity,
      lastMovementAt: new Date(apiResponse.lastMovementAt),
      updatedAt: new Date(apiResponse.updatedAt),
    };
  }

  static balanceToDomainList(apiResponses: StockBalanceApiResponse[]): StockBalance[] {
    return apiResponses.map(this.balanceToDomain);
  }

  static movementToDomain(apiResponse: StockMovementApiResponse): StockMovement {
    return {
      id: apiResponse.id,
      itemId: apiResponse.itemId,
      type: apiResponse.type as StockMovementType,
      quantity: apiResponse.quantity,
      balanceBefore: apiResponse.balanceBefore,
      balanceAfter: apiResponse.balanceAfter,
      reason: apiResponse.reason,
      requisitionId: apiResponse.requisitionId,
      userId: apiResponse.userId,
      createdAt: new Date(apiResponse.createdAt),
    };
  }

  static movementToDomainList(apiResponses: StockMovementApiResponse[]): StockMovement[] {
    return apiResponses.map(this.movementToDomain);
  }

  static alertToDomain(apiResponse: StockAlertApiResponse): StockAlert {
    return {
      itemId: apiResponse.itemId,
      itemDescription: apiResponse.itemDescription,
      currentQuantity: apiResponse.currentQuantity,
      minimumQuantity: apiResponse.minimumQuantity,
      difference: apiResponse.difference,
    };
  }

  static alertToDomainList(apiResponses: StockAlertApiResponse[]): StockAlert[] {
    return apiResponses.map(this.alertToDomain);
  }

  static validateBalance(apiResponse: StockBalanceApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.itemId) {
      console.error('Invalid stock balance data from API:', apiResponse);
      return false;
    }

    if (apiResponse.quantity < 0) {
      console.error('Invalid stock quantity from API:', apiResponse.quantity);
      return false;
    }

    return true;
  }

  static validateMovement(apiResponse: StockMovementApiResponse): boolean {
    if (!apiResponse.id || !apiResponse.itemId || !apiResponse.userId) {
      console.error('Invalid stock movement data from API:', apiResponse);
      return false;
    }

    if (!['ENTRY', 'EXIT', 'ADJUSTMENT'].includes(apiResponse.type)) {
      console.error('Invalid movement type from API:', apiResponse.type);
      return false;
    }

    return true;
  }
}
