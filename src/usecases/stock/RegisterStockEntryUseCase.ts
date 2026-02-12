// Use Case: Register Stock Entry
// Regra de negócio: Registrar entrada de materiais no estoque

import { stockGateway } from '../../gateways/StockGateway';
import { itemGateway } from '../../gateways/ItemGateway';
import { StockAdapter } from '../../adapters/StockAdapter';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import type { StockMovement } from '../../domain/entities/Stock';

export interface RegisterStockEntryInput {
  itemId: string;
  quantity: number;
  reason: string;
}

export interface RegisterStockEntryOutput {
  success: boolean;
  movement?: StockMovement;
  error?: string;
}

export class RegisterStockEntryUseCase {
  async execute(input: RegisterStockEntryInput): Promise<RegisterStockEntryOutput> {
    try {
      // Validações
      if (!input.itemId) {
        return {
          success: false,
          error: 'Item é obrigatório',
        };
      }

      if (!input.quantity || input.quantity <= 0) {
        return {
          success: false,
          error: 'Quantidade deve ser maior que zero',
        };
      }

      if (!input.reason || input.reason.trim().length === 0) {
        return {
          success: false,
          error: 'Motivo da entrada é obrigatório',
        };
      }

      if (input.reason.trim().length < 5) {
        return {
          success: false,
          error: 'Motivo deve ter pelo menos 5 caracteres',
        };
      }

      // Validar se item existe e está ativo
      const itemResponse = await itemGateway.getById(input.itemId);
      if (!itemResponse.success || !itemResponse.data) {
        return {
          success: false,
          error: 'Item não encontrado',
        };
      }

      const item = ItemAdapter.safeToDomain(itemResponse.data);
      if (!item) {
        return {
          success: false,
          error: 'Dados de item inválidos',
        };
      }

      if (item.status !== 'ACTIVE') {
        return {
          success: false,
          error: 'Não é possível dar entrada em item inativo',
        };
      }

      // Registrar entrada
      const response = await stockGateway.registerEntry({
        itemId: input.itemId,
        quantity: input.quantity,
        reason: input.reason.trim(),
      });

      if (!response.success || !response.data) {
        return {
          success: false,
          error: response.message || 'Erro ao registrar entrada',
        };
      }

      const movement = StockAdapter.movementToDomain(response.data);

      return {
        success: true,
        movement,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erro ao registrar entrada',
      };
    }
  }
}

export const registerStockEntryUseCase = new RegisterStockEntryUseCase();

