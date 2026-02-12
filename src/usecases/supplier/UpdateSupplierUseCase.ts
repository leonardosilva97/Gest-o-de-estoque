// Use Case: Update Supplier
// Updates an existing supplier

import type { SupplierGateway } from '../../gateways/SupplierGateway';
import { SupplierAdapter } from '../../adapters/SupplierAdapter';
import type { UpdateSupplierDTO, Supplier } from '../../domain/entities/Supplier';
import { SupplierStatus } from '../../domain/entities/Supplier';
import { ItemCategory } from '../../domain/entities/Item';
import { isValidCNPJ } from '../../utils/validators';

interface UpdateSupplierInput {
    supplierId: string;
    companyName?: string;
    cnpj?: string;
    contact?: string;
    category?: ItemCategory;
    contractStart?: Date;
    contractEnd?: Date;
    status?: SupplierStatus;
}

interface UpdateSupplierOutput {
    success: boolean;
    supplier?: Supplier;
    error?: string;
}

export async function updateSupplier(
    input: UpdateSupplierInput,
    supplierGateway: SupplierGateway
): Promise<UpdateSupplierOutput> {
    // Validations
    if (input.cnpj && !isValidCNPJ(input.cnpj)) {
        return { success: false, error: 'CNPJ inválido' };
    }

    if (input.contractStart && input.contractEnd && input.contractEnd <= input.contractStart) {
        return { success: false, error: 'Data de fim deve ser posterior à data de início' };
    }

    try {
        const dto: UpdateSupplierDTO = {};

        if (input.companyName) dto.companyName = input.companyName.trim();
        if (input.cnpj) dto.cnpj = input.cnpj.replace(/\D/g, '');
        if (input.contact) dto.contact = input.contact.trim();
        if (input.category) dto.category = input.category;
        if (input.contractStart) dto.contractStart = input.contractStart;
        if (input.contractEnd) dto.contractEnd = input.contractEnd;
        if (input.status) dto.status = input.status;

        const response = await supplierGateway.update(input.supplierId, dto);
        const supplier = SupplierAdapter.toDomain(response.data);

        return { success: true, supplier };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao atualizar fornecedor'
        };
    }
}
