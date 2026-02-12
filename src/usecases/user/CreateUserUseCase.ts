// Use Case: Create User
// Creates a new user with validation

import type { UserGateway } from '../../gateways/UserGateway';
import { UserAdapter } from '../../adapters/UserAdapter';
import type { CreateUserDTO, User } from '../../domain/entities/User';
import { isValidEmail, isRequired } from '../../utils/validators';

interface CreateUserInput {
    name: string;
    email: string;
    unit: string;
    password: string;
    role: 'ADMIN' | 'USER';
}

interface CreateUserOutput {
    success: boolean;
    user?: User;
    error?: string;
}

export async function createUser(
    input: CreateUserInput,
    userGateway: UserGateway
): Promise<CreateUserOutput> {
    // Validations
    if (!isRequired(input.name)) {
        return { success: false, error: 'Nome é obrigatório' };
    }

    if (!isRequired(input.email) || !isValidEmail(input.email)) {
        return { success: false, error: 'Email inválido' };
    }

    if (!isRequired(input.unit)) {
        return { success: false, error: 'Unidade é obrigatória' };
    }

    if (!isRequired(input.password) || input.password.length < 6) {
        return { success: false, error: 'Senha deve ter no mínimo 6 caracteres' };
    }

    if (!['ADMIN', 'USER'].includes(input.role)) {
        return { success: false, error: 'Perfil inválido' };
    }

    try {
        const dto: CreateUserDTO = {
            name: input.name.trim(),
            email: input.email.trim().toLowerCase(),
            unit: input.unit.trim(),
            password: input.password,
            role: input.role,
        };

        const response = await userGateway.create(dto);
        const user = UserAdapter.toDomain(response.data);

        return { success: true, user };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao criar usuário'
        };
    }
}
