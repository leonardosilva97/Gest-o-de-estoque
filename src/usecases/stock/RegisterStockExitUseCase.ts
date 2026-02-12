// Use Case: Register Stock Exit
// Regra de negocio: Registrar saida de materiais do estoque

import { stockGateway } from '../../gateways/StockGateway';
import { itemGateway } from '../../gateways/ItemGateway';
import { StockAdapter } from '../../adapters/StockAdapter';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import type { StockMovement } from '../../domain/entities/Stock';

export interface RegisterStockExitInput {
  itemId: string;
  quantity: number;
  reason: string;
  requisitionId?: string;
}

export interface RegisterStockExitOutput {
  success: boolean;
  movement?: StockMovement;
  error?: string;
}

export class RegisterStockExitUseCase {
  async execute(input: RegisterStockExitInput): Promise<RegisterStockExitOutput> {
    try {
      if (!input.itemId) {
        return { success: false, error: 'Item e obrigatorio' };
      }

      if (!input.quantity || input.quantity <= 0) {
        return { success: false, error: 'Quantidade deve ser maior que zero' };
      }

      if (!input.reason || input.reason.trim().length === 0) {
        return { success: false, error: 'Motivo da saida e obrigatorio' };
      }

      if (input.reason.trim().length < 5) {
        return { success: false, error: 'Motivo deve ter pelo menos 5 caracteres' };
      }

      const itemResponse = await itemGateway.getById(input.itemId);
      if (!itemResponse.success || !itemResponse.data) {
        return { success: false, error: 'Item nao encontrado' };
      }

      const item = ItemAdapter.safeToDomain(itemResponse.data);
      if (!item) {
        return { success: false, error: 'Dados de item invalidos' };
      }

      if (item.status !== 'ACTIVE') {
        return { success: false, error: 'Nao e possivel dar saida de item inativo' };
      }

      const balanceResponse = await stockGateway.getBalanceByItem(input.itemId);
      if (balanceResponse.success && balanceResponse.data) {
        const balance = StockAdapter.balanceToDomain(balanceResponse.data);
        const newBalance = balance.quantity - input.quantity;
        if (newBalance < 0) {
          return {
            success: false,
            error: `Saida resultaria em estoque negativo. Saldo atual: ${balance.quantity}`,
          };
        }
      }

      const response = await stockGateway.registerExit({
        itemId: input.itemId,
        quantity: input.quantity,
        reason: input.reason.trim(),
        requisitionId: input.requisitionId,
      });

      if (!response.success || !response.data) {
        return { success: false, error: response.message || 'Erro ao registrar saida' };
      }

      const movement = StockAdapter.movementToDomain(response.data);
      return { success: true, movement };
    } catch (error: any) {
      return { success: false, error: error.message || 'Erro ao registrar saida' };
    }
  }
}

export const registerStockExitUseCase = new RegisterStockExitUseCase();
