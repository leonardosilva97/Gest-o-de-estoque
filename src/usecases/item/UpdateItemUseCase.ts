// Use Case: Update Item
// Updates an existing licitado item

import type { ItemGateway } from '../../gateways/ItemGateway';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import type { UpdateItemDTO, Item } from '../../domain/entities/Item';
import { ItemCategory, UnitOfMeasure, ItemStatus } from '../../domain/entities/Item';
import { isPositiveNumber } from '../../utils/validators';

interface UpdateItemInput {
    itemId: string;
    code?: string;
    description?: string;
    category?: ItemCategory;
    supplierId?: string;
    unitOfMeasure?: UnitOfMeasure;
    unitPrice?: number;
    status?: ItemStatus;
    minimumStock?: number;
}

interface UpdateItemOutput {
    success: boolean;
    item?: Item;
    error?: string;
}

export async function updateItem(
    input: UpdateItemInput,
    itemGateway: ItemGateway
): Promise<UpdateItemOutput> {
    // Validations
    if (input.unitPrice !== undefined && !isPositiveNumber(input.unitPrice)) {
        return { success: false, error: 'Preço unitário deve ser maior que zero' };
    }

    if (input.minimumStock !== undefined && input.minimumStock < 0) {
        return { success: false, error: 'Estoque mínimo não pode ser negativo' };
    }

    try {
        const dto: UpdateItemDTO = {};

        if (input.code) dto.code = input.code.trim().toUpperCase();
        if (input.description) dto.description = input.description.trim();
        if (input.category) dto.category = input.category;
        if (input.supplierId) dto.supplierId = input.supplierId;
        if (input.unitOfMeasure) dto.unitOfMeasure = input.unitOfMeasure;
        if (input.unitPrice !== undefined) dto.unitPrice = input.unitPrice;
        if (input.status) dto.status = input.status;
        if (input.minimumStock !== undefined) dto.minimumStock = input.minimumStock;

        const response = await itemGateway.update(input.itemId, dto);
        const item = ItemAdapter.toDomain(response.data);

        return { success: true, item };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao atualizar item'
        };
    }
}
