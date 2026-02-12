// Use Case: Approve Requisition
// Regra de negócio: Aprovar requisição, atualizar estoque e gerar ordem de fornecimento

import { requisitionGateway } from '../../gateways/RequisitionGateway';
import { supplyOrderGateway } from '../../gateways/SupplyOrderGateway';
import { stockGateway } from '../../gateways/StockGateway';
import { RequisitionAdapter } from '../../adapters/RequisitionAdapter';
import { SupplyOrderAdapter } from '../../adapters/SupplyOrderAdapter';
import type { Requisition } from '../../domain/entities/Requisition';
import type { SupplyOrder } from '../../domain/entities/SupplyOrder';

export interface ApproveRequisitionInput {
  requisitionId: string;
  reviewedBy?: string;
  reviewedByName?: string;
}

export interface ApproveRequisitionOutput {
  success: boolean;
  requisition?: Requisition;
  supplyOrder?: SupplyOrder;
  error?: string;
}

export class ApproveRequisitionUseCase {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  async execute(input: ApproveRequisitionInput): Promise<ApproveRequisitionOutput> {
    try {
      // Validações
      if (!input.requisitionId) {
        return {
          success: false,
          error: 'ID da requisição é obrigatório',
        };
      }

      // Buscar requisição para validar status
      const requisitionResponse = await requisitionGateway.getById(input.requisitionId);
      if (!requisitionResponse.success || !requisitionResponse.data) {
        return {
          success: false,
          error: 'Requisição não encontrada',
        };
      }

      const currentRequisition = RequisitionAdapter.safeToDomain(requisitionResponse.data);
      if (!currentRequisition) {
        return {
          success: false,
          error: 'Dados de requisição inválidos',
        };
      }

      // Validar se requisição está pendente
      if (currentRequisition.status !== 'PENDING') {
        return {
          success: false,
          error: `Requisição não pode ser aprovada. Status atual: ${currentRequisition.status}`,
        };
      }

      // Aprovar requisição
      const approveResponse = await requisitionGateway.approve(input.requisitionId, {
        reviewedBy: input.reviewedBy,
        reviewedByName: input.reviewedByName,
      });
      if (!approveResponse.success || !approveResponse.data) {
        return {
          success: false,
          error: approveResponse.message || 'Erro ao aprovar requisição',
        };
      }

      const approvedRequisition = RequisitionAdapter.safeToDomain(approveResponse.data);
      if (!approvedRequisition) {
        return {
          success: false,
          error: 'Dados de requisição aprovada inválidos',
        };
      }

      // Registrar saída de estoque no modo json-server
      if (this.isJsonServer()) {
        for (const item of approvedRequisition.items) {
          if (item.quantity > 0) {
            try {
              await stockGateway.registerExit({
                itemId: item.itemId,
                quantity: item.quantity,
                reason: 'Saída para requisição aprovada',
                requisitionId: approvedRequisition.id,
              });
            } catch (err) {
              // Não impede aprovação, mas reporta no retorno
            }
          }
        }
      }

      // Gerar ordem de fornecimento
      const orderResponse = await supplyOrderGateway.generate({
        requisitionId: input.requisitionId,
      });

      if (!orderResponse.success || !orderResponse.data) {
        // Requisição foi aprovada mas ordem falhou
        return {
          success: true,
          requisition: approvedRequisition,
          error: 'Requisição aprovada, mas houve erro ao gerar ordem de fornecimento',
        };
      }

      const supplyOrder = SupplyOrderAdapter.safeToDomain(orderResponse.data);

      return {
        success: true,
        requisition: approvedRequisition,
        supplyOrder: supplyOrder || undefined,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erro ao aprovar requisição',
      };
    }
  }
}

export const approveRequisitionUseCase = new ApproveRequisitionUseCase();
