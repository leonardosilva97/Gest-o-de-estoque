// Use Case: Update User
// Updates an existing user

import type { UserGateway } from '../../gateways/UserGateway';
import { UserAdapter } from '../../adapters/UserAdapter';
import type { UpdateUserDTO, User } from '../../domain/entities/User';
import { isValidEmail } from '../../utils/validators';

interface UpdateUserInput {
    userId: string;
    name?: string;
    email?: string;
    unit?: string;
    status?: 'ACTIVE' | 'INACTIVE';
}

interface UpdateUserOutput {
    success: boolean;
    user?: User;
    error?: string;
}

export async function updateUser(
    input: UpdateUserInput,
    userGateway: UserGateway
): Promise<UpdateUserOutput> {
    // Validations
    if (input.email && !isValidEmail(input.email)) {
        return { success: false, error: 'Email inválido' };
    }

    try {
        const dto: UpdateUserDTO = {};

        if (input.name) dto.name = input.name.trim();
        if (input.email) dto.email = input.email.trim().toLowerCase();
        if (input.unit) dto.unit = input.unit.trim();
        if (input.status) dto.status = input.status;

        const response = await userGateway.update(input.userId, dto);
        const user = UserAdapter.toDomain(response.data);

        return { success: true, user };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao atualizar usuário'
        };
    }
}
