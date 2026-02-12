// Use Case: Reject Requisition
// Regra de negócio: Reprovar requisição com justificativa obrigatória

import { requisitionGateway } from '../../gateways/RequisitionGateway';
import { RequisitionAdapter } from '../../adapters/RequisitionAdapter';
import type { Requisition } from '../../domain/entities/Requisition';

export interface RejectRequisitionInput {
  requisitionId: string;
  rejectionReason: string;
  reviewedBy?: string;
  reviewedByName?: string;
}

export interface RejectRequisitionOutput {
  success: boolean;
  requisition?: Requisition;
  error?: string;
}

export class RejectRequisitionUseCase {
  async execute(input: RejectRequisitionInput): Promise<RejectRequisitionOutput> {
    try {
      // Validações
      if (!input.requisitionId) {
        return {
          success: false,
          error: 'ID da requisição é obrigatório',
        };
      }

      if (!input.rejectionReason || input.rejectionReason.trim().length === 0) {
        return {
          success: false,
          error: 'Justificativa de reprovação é obrigatória',
        };
      }

      if (input.rejectionReason.trim().length < 10) {
        return {
          success: false,
          error: 'Justificativa deve ter pelo menos 10 caracteres',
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
          error: `Requisição não pode ser reprovada. Status atual: ${currentRequisition.status}`,
        };
      }

      // Reprovar requisição
      const rejectResponse = await requisitionGateway.reject(
        input.requisitionId,
        input.rejectionReason.trim(),
        {
          reviewedBy: input.reviewedBy,
          reviewedByName: input.reviewedByName,
        }
      );

      if (!rejectResponse.success || !rejectResponse.data) {
        return {
          success: false,
          error: rejectResponse.message || 'Erro ao reprovar requisição',
        };
      }

      const rejectedRequisition = RequisitionAdapter.safeToDomain(rejectResponse.data);
      if (!rejectedRequisition) {
        return {
          success: false,
          error: 'Dados de requisição reprovada inválidos',
        };
      }

      return {
        success: true,
        requisition: rejectedRequisition,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erro ao reprovar requisição',
      };
    }
  }
}

export const rejectRequisitionUseCase = new RejectRequisitionUseCase();
