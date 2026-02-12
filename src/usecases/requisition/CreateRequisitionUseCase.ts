// Use Case: Create Requisition
// Regra de negócio: Criar requisição de materiais

import { requisitionGateway } from '../../gateways/RequisitionGateway';
import { stockGateway } from '../../gateways/StockGateway';
import { itemGateway } from '../../gateways/ItemGateway';
import { RequisitionAdapter } from '../../adapters/RequisitionAdapter';
import { StockAdapter } from '../../adapters/StockAdapter';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import type { Requisition } from '../../domain/entities/Requisition';

export interface CreateRequisitionInput {
  requestingUnit: string;
  requestingUserId: string;
  requestingUserName?: string;
  category: string;
  items: Array<{
    itemId: string;
    quantity: number;
  }>;
  observations?: string;
}

export interface CreateRequisitionOutput {
  success: boolean;
  requisition?: Requisition;
  error?: string;
}

export class CreateRequisitionUseCase {
  async execute(input: CreateRequisitionInput): Promise<CreateRequisitionOutput> {
    try {
      // Validações básicas
      if (!input.requestingUnit || !input.category || !input.requestingUserId) {
        return {
          success: false,
          error: 'Unidade, categoria e usuário são obrigatórios',
        };
      }

      if (!input.items || input.items.length === 0) {
        return {
          success: false,
          error: 'Adicione pelo menos um item à requisição',
        };
      }

      // Validar quantidades
      for (const item of input.items) {
        if (item.quantity <= 0) {
          return {
            success: false,
            error: 'Quantidade deve ser maior que zero',
          };
        }
      }

      // Buscar itens para validar se estão ativos
      const itemsResponse = await itemGateway.getActive();
      if (!itemsResponse.success) {
        return {
          success: false,
          error: 'Erro ao buscar itens',
        };
      }

      const activeItems = ItemAdapter.safeToDomainList(itemsResponse.data);
      const activeItemIds = new Set(activeItems.map(i => i.id));

      // Validar se todos os itens estão ativos
      for (const item of input.items) {
        if (!activeItemIds.has(item.itemId)) {
          return {
            success: false,
            error: 'Um ou mais itens estão inativos ou não existem',
          };
        }
      }

      // Buscar saldos de estoque
      const stockResponse = await stockGateway.getAllBalances();
      if (!stockResponse.success) {
        return {
          success: false,
          error: 'Erro ao verificar estoque',
        };
      }

      const stockBalances = StockAdapter.balanceToDomainList(stockResponse.data);
      const stockMap = new Map(stockBalances.map(s => [s.itemId, s.quantity]));

      // Validar se há estoque suficiente
      for (const item of input.items) {
        const availableStock = stockMap.get(item.itemId) || 0;
        if (item.quantity > availableStock) {
          const itemData = activeItems.find(i => i.id === item.itemId);
          return {
            success: false,
            error: `Estoque insuficiente para ${itemData?.description || 'item'}. Disponível: ${availableStock}`,
          };
        }
      }

      const itemsWithDetails = input.items.map((it) => {
        const itemData = activeItems.find((i) => i.id === it.itemId);
        const unitPrice = itemData?.unitPrice ?? 0;
        return {
          itemId: it.itemId,
          quantity: it.quantity,
          itemDescription: itemData?.description,
          unitPrice,
          totalPrice: unitPrice * it.quantity,
        };
      });

      // Criar requisição
      const response = await requisitionGateway.create({
        requestingUnit: input.requestingUnit,
        requestingUserId: input.requestingUserId,
        requestingUserName: input.requestingUserName,
        category: input.category,
        items: itemsWithDetails,
        observations: input.observations,
      });

      if (!response.success || !response.data) {
        return {
          success: false,
          error: response.message || 'Erro ao criar requisição',
        };
      }

      const requisition = RequisitionAdapter.safeToDomain(response.data);

      if (!requisition) {
        return {
          success: false,
          error: 'Dados de requisição inválidos',
        };
      }

      return {
        success: true,
        requisition,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erro ao criar requisição',
      };
    }
  }
}

export const createRequisitionUseCase = new CreateRequisitionUseCase();
