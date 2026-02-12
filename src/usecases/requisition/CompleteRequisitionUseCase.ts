// Use Case: Complete Requisition
// Regra de negocio: Concluir requisicao

import { requisitionGateway } from '../../gateways/RequisitionGateway';
import { RequisitionAdapter } from '../../adapters/RequisitionAdapter';
import type { Requisition } from '../../domain/entities/Requisition';

export interface CompleteRequisitionInput {
  requisitionId: string;
}

export interface CompleteRequisitionOutput {
  success: boolean;
  requisition?: Requisition;
  error?: string;
}

export class CompleteRequisitionUseCase {
  async execute(input: CompleteRequisitionInput): Promise<CompleteRequisitionOutput> {
    try {
      if (!input.requisitionId) {
        return { success: false, error: 'ID da requisicao e obrigatorio' };
      }

      const requisitionResponse = await requisitionGateway.getById(input.requisitionId);
      if (!requisitionResponse.success || !requisitionResponse.data) {
        return { success: false, error: 'Requisicao nao encontrada' };
      }

      const current = RequisitionAdapter.safeToDomain(requisitionResponse.data);
      if (!current) {
        return { success: false, error: 'Dados de requisicao invalidos' };
      }

      if (current.status !== 'APPROVED' && current.status !== 'IN_PROGRESS') {
        return {
          success: false,
          error: `Requisicao nao pode ser concluida. Status atual: ${current.status}`,
        };
      }

      const completeResponse = await requisitionGateway.complete(input.requisitionId);
      if (!completeResponse.success || !completeResponse.data) {
        return { success: false, error: completeResponse.message || 'Erro ao concluir requisicao' };
      }

      const completed = RequisitionAdapter.safeToDomain(completeResponse.data);
      if (!completed) {
        return { success: false, error: 'Dados de requisicao concluida invalidos' };
      }

      return { success: true, requisition: completed };
    } catch (error: any) {
      return { success: false, error: error.message || 'Erro ao concluir requisicao' };
    }
  }
}

export const completeRequisitionUseCase = new CompleteRequisitionUseCase();
