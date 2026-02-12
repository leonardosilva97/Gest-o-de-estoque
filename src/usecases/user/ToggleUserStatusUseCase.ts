// Use Case: Toggle User Status
// Activates or deactivates a user

import type { UserGateway } from '../../gateways/UserGateway';
import { UserAdapter } from '../../adapters/UserAdapter';
import type { User } from '../../domain/entities/User';
import { UserStatus } from '../../domain/entities/User';

interface ToggleUserStatusInput {
    userId: string;
    newStatus: UserStatus;
}

interface ToggleUserStatusOutput {
    success: boolean;
    user?: User;
    error?: string;
}

export async function toggleUserStatus(
    input: ToggleUserStatusInput,
    userGateway: UserGateway
): Promise<ToggleUserStatusOutput> {
    try {
        const response = await userGateway.update(input.userId, {
            status: input.newStatus,
        });

        const user = UserAdapter.toDomain(response.data);

        return { success: true, user };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.message || 'Erro ao alterar status do usuário'
        };
    }
}
