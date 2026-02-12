// Domain Entity: User
// Representa um usuário do sistema (ADMIN ou USER)

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  unit: string; // Unidade à qual o usuário pertence
  role: UserRole; // Perfil definido pelo backend
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string; // ID do usuário que criou
}

export interface CreateUserDTO {
  name: string;
  email: string;
  unit: string;
  password: string;
  role: UserRole;
}

export interface UpdateUserDTO {
  name?: string;
  email?: string;
  unit?: string;
  status?: UserStatus;
}
