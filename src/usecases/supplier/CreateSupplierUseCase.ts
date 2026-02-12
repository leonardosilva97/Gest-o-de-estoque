// Use Case: Create Supplier
// Creates a new supplier with validation

import type { SupplierGateway } from '../../gateways/SupplierGateway';
import { SupplierAdapter } from '../../adapters/SupplierAdapter';
import type { CreateSupplierDTO, Supplier } from '../../domain/entities/Supplier';
import { ItemCategory } from '../../domain/entities/Item';
import { isRequired, isValidCNPJ } from '../../utils/validators';

interface CreateSupplierInput {
    companyName: string;
    cnpj: string;
    contact: string;
    category: ItemCategory;
    contractStart: Date;
    contractEnd: Date;
}

interface CreateSupplierOutput {
    success: boolean;
    supplier?: Supplier;
    error?: string;
}

export async function createSupplier(
    input: CreateSupplierInput,
    supplierGateway: SupplierGateway
): Promise<CreateSupplierOutput> {
    // Validations
    if (!isRequired(input.companyName)) {
        return { success: false, error: 'Razão social é obrigatória' };
    }

    if (!isRequired(input.cnpj) || !isValidCNPJ(input.cnpj)) {
        return { success: false, error: 'CNPJ inválido' };
    }

    if (!isRequired(input.contact)) {
        return { success: false, error: 'Contato é obrigatório' };
    }

    if (input.contractEnd <= input.contractStart) {
        return { success: false, error: 'Data de fim deve ser posterior à data de início' };
    }

    try {
        const dto: CreateSupplierDTO = {
            companyName: input.companyName.trim(),
            cnpj: input.cnpj.replace(/\D/g, ''),
            contact: input.contact.trim(),
            category: input.category,
            contractStart: input.contractStart,
            contractEnd: input.contractEnd,
        };

        const response = await supplierGateway.create(dto);
        const supplier = SupplierAdapter.toDomain(response.data);

        return { success: true, supplier };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao criar fornecedor'
        };
    }
}
