// Use Case: Register Stock Adjustment
// Regra de negócio: Registrar ajuste de estoque (perdas, avarias, correções)

import { stockGateway } from '../../gateways/StockGateway';
import { itemGateway } from '../../gateways/ItemGateway';
import { StockAdapter } from '../../adapters/StockAdapter';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import type { StockMovement } from '../../domain/entities/Stock';

export interface RegisterStockAdjustmentInput {
  itemId: string;
  quantity: number; // Pode ser positivo ou negativo
  reason: string;
}

export interface RegisterStockAdjustmentOutput {
  success: boolean;
  movement?: StockMovement;
  error?: string;
}

export class RegisterStockAdjustmentUseCase {
  async execute(input: RegisterStockAdjustmentInput): Promise<RegisterStockAdjustmentOutput> {
    try {
      // Validações
      if (!input.itemId) {
        return {
          success: false,
          error: 'Item é obrigatório',
        };
      }

      if (input.quantity === 0) {
        return {
          success: false,
          error: 'Quantidade de ajuste não pode ser zero',
        };
      }

      if (!input.reason || input.reason.trim().length === 0) {
        return {
          success: false,
          error: 'Motivo do ajuste é obrigatório',
        };
      }

      if (input.reason.trim().length < 10) {
        return {
          success: false,
          error: 'Motivo deve ter pelo menos 10 caracteres (ajustes requerem justificativa detalhada)',
        };
      }

      // Validar se item existe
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

      // Buscar saldo atual para validar ajuste negativo
      if (input.quantity < 0) {
        const balanceResponse = await stockGateway.getBalanceByItem(input.itemId);
        if (balanceResponse.success && balanceResponse.data) {
          const balance = StockAdapter.balanceToDomain(balanceResponse.data);
          const newBalance = balance.quantity + input.quantity;
          
          if (newBalance < 0) {
            return {
              success: false,
              error: `Ajuste resultaria em estoque negativo. Saldo atual: ${balance.quantity}`,
            };
          }
        }
      }

      // Registrar ajuste
      const response = await stockGateway.registerAdjustment({
        itemId: input.itemId,
        quantity: input.quantity,
        reason: input.reason.trim(),
      });

      if (!response.success || !response.data) {
        return {
          success: false,
          error: response.message || 'Erro ao registrar ajuste',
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
        error: error.message || 'Erro ao registrar ajuste',
      };
    }
  }
}

export const registerStockAdjustmentUseCase = new RegisterStockAdjustmentUseCase();

