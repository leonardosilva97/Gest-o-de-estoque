// Use Case: Create Item
// Creates a new licitado item with validation

import type { ItemGateway } from '../../gateways/ItemGateway';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import type { CreateItemDTO, Item } from '../../domain/entities/Item';
import { ItemCategory, UnitOfMeasure } from '../../domain/entities/Item';
import { isRequired, isPositiveNumber } from '../../utils/validators';

interface CreateItemInput {
    code: string;
    description: string;
    category: ItemCategory;
    supplierId: string;
    unitOfMeasure: UnitOfMeasure;
    unitPrice: number;
    minimumStock?: number;
}

interface CreateItemOutput {
    success: boolean;
    item?: Item;
    error?: string;
}

export async function createItem(
    input: CreateItemInput,
    itemGateway: ItemGateway
): Promise<CreateItemOutput> {
    // Validations
    if (!isRequired(input.code)) {
        return { success: false, error: 'Código é obrigatório' };
    }

    if (!isRequired(input.description)) {
        return { success: false, error: 'Descrição é obrigatória' };
    }

    if (!isRequired(input.supplierId)) {
        return { success: false, error: 'Fornecedor é obrigatório' };
    }

    if (!isPositiveNumber(input.unitPrice)) {
        return { success: false, error: 'Preço unitário deve ser maior que zero' };
    }

    if (input.minimumStock !== undefined && input.minimumStock < 0) {
        return { success: false, error: 'Estoque mínimo não pode ser negativo' };
    }

    try {
        const dto: CreateItemDTO = {
            code: input.code.trim().toUpperCase(),
            description: input.description.trim(),
            category: input.category,
            supplierId: input.supplierId,
            unitOfMeasure: input.unitOfMeasure,
            unitPrice: input.unitPrice,
            minimumStock: input.minimumStock,
        };

        const response = await itemGateway.create(dto);
        const item = ItemAdapter.toDomain(response.data);

        return { success: true, item };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao criar item'
        };
    }
}
