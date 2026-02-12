// Page: Users Management (ADMIN)
// Lista e gerencia usuários do sistema

import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import Table, { type Column } from '../../components/Table';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { useUserStore } from '../../../store/userStore';
import { type User, UserRole, UserStatus } from '../../../domain/entities/User';
import { UserGateway } from '../../../gateways/UserGateway';
import { UserAdapter } from '../../../adapters/UserAdapter';
import { createUser } from '../../../usecases/user/CreateUserUseCase';
import { updateUser } from '../../../usecases/user/UpdateUserUseCase';
import { toggleUserStatus } from '../../../usecases/user/ToggleUserStatusUseCase';
import { formatDateTime } from '../../../utils/formatters';
import { useToastStore } from '../../../store/toastStore';
import { useDialogStore } from '../../../store/dialogStore';

const userGateway = new UserGateway();

export default function UsersPage() {
  const { users, setUsers, addUser, updateUser: updateUserInStore, setLoading, isLoading } = useUserStore();
  const { addToast } = useToastStore();
  const { confirm } = useDialogStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  // Load users on mount
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await userGateway.getAll();
      const normalizedUsers = UserAdapter.toDomainList(response.data);
      setUsers(normalizedUsers);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (user?: User) => {
    setEditingUser(user || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingUser(null);
    setIsModalOpen(false);
  };

  const handleToggleStatus = async (user: User) => {
    const newStatus = user.status === UserStatus.ACTIVE ? UserStatus.INACTIVE : UserStatus.ACTIVE;
    const confirmText =
      newStatus === UserStatus.ACTIVE
        ? `Ativar o usuário ${user.name}?`
        : `Desativar o usuário ${user.name}?`;
    const ok = await confirm({
      title: 'Confirmar ação',
      message: confirmText,
      confirmText: 'Confirmar',
      cancelText: 'Cancelar',
    });
    if (!ok) return;
    const result = await toggleUserStatus({
      userId: user.id,
      newStatus,
    }, userGateway);

    if (result.success && result.user) {
      updateUserInStore(result.user);
      addToast({
        type: 'success',
        message: `Usuário ${newStatus === UserStatus.ACTIVE ? 'ativado' : 'desativado'} com sucesso!`,
      });
    } else {
      addToast({ type: 'error', message: result.error || 'Erro ao alterar status' });
    }
  };

  // Filter users
  const filteredUsers = users.filter(user => {
    const name = (user.name || '').toLowerCase();
    const email = (user.email || '').toLowerCase();
    const matchesSearch = name.includes(searchTerm.toLowerCase()) ||
                         email.includes(searchTerm.toLowerCase());
    const matchesRole = !filterRole || user.role === filterRole;
    const matchesStatus = !filterStatus || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const columns: Column<User>[] = [
    {
      key: 'name',
      header: 'Nome',
      sortable: true,
    },
    {
      key: 'email',
      header: 'Email',
      sortable: true,
    },
    {
      key: 'unit',
      header: 'Unidade',
      sortable: true,
    },
    {
      key: 'role',
      header: 'Perfil',
      render: (user) => (
        <span className={`font-medium ${user.role === UserRole.ADMIN ? 'text-blue-600' : 'text-gray-600'}`}>
          {user.role === UserRole.ADMIN ? 'Administrador' : 'Usuário'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (user) => <StatusBadge status={user.status} size="sm" />,
    },
    {
      key: 'createdAt',
      header: 'Criado em',
      render: (user) => formatDateTime(user.createdAt),
    },
    {
      key: 'actions',
      header: 'Ações',
      render: (user) => (
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(user);
            }}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Editar
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleToggleStatus(user);
            }}
            className={`text-sm font-medium ${
              user.status === UserStatus.ACTIVE 
                ? 'text-red-600 hover:text-red-800' 
                : 'text-green-600 hover:text-green-800'
            }`}
          >
            {user.status === UserStatus.ACTIVE ? 'Desativar' : 'Ativar'}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Usuários"
        description="Gerenciar usuários do sistema"
        actions={
          <Button onClick={() => handleOpenModal()}>
            + Novo Usuário
          </Button>
        }
      />

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            type="text"
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select
            placeholder="Todos os perfis"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            options={[
              { value: UserRole.ADMIN, label: 'Administrador' },
              { value: UserRole.USER, label: 'Usuário' },
            ]}
          />
          <Select
            placeholder="Todos os status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={[
              { value: UserStatus.ACTIVE, label: 'Ativo' },
              { value: UserStatus.INACTIVE, label: 'Inativo' },
            ]}
          />
        </div>
      </div>

      {/* Tabela */}
      <Table
        columns={columns}
        data={filteredUsers}
        keyExtractor={(user) => user.id}
        isLoading={isLoading}
        emptyMessage="Nenhum usuário encontrado"
      />

      {/* Modal de Criação/Edição */}
      {isModalOpen && (
        <UserFormModal
          user={editingUser}
          onClose={handleCloseModal}
          onSuccess={(user) => {
            if (editingUser) {
              updateUserInStore(user);
            } else {
              addUser(user);
            }
            handleCloseModal();
          }}
        />
      )}
    </div>
  );
}

// Modal de Formulário de Usuário
interface UserFormModalProps {
  user: User | null;
  onClose: () => void;
  onSuccess: (user: User) => void;
}

function UserFormModal({ user, onClose, onSuccess }: UserFormModalProps) {
  const { addToast } = useToastStore();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    unit: user?.unit || '',
    password: '',
    confirmPassword: '',
    role: user?.role || UserRole.USER,
    status: user?.status || UserStatus.ACTIVE,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateCreate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.password || formData.password.length < 6) {
      nextErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }
    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Confirme a senha';
    }
    if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'As senhas não coincidem';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user && !validateCreate()) return;
    setIsSubmitting(true);
    setErrors({});

    try {
      if (user) {
        // Update
        const result = await updateUser({
          userId: user.id,
          name: formData.name,
          email: formData.email,
          unit: formData.unit,
          status: formData.status,
        }, userGateway);

        if (result.success && result.user) {
          addToast({ type: 'success', message: 'Usuário atualizado com sucesso!' });
          onSuccess(result.user);
        } else {
          addToast({ type: 'error', message: result.error || 'Erro ao atualizar usuário' });
        }
      } else {
        // Create
        const result = await createUser({
          name: formData.name,
          email: formData.email,
          unit: formData.unit,
          password: formData.password,
          role: formData.role,
        }, userGateway);

        if (result.success && result.user) {
          addToast({ type: 'success', message: 'Usuário criado com sucesso!' });
          onSuccess(result.user);
        } else {
          addToast({ type: 'error', message: result.error || 'Erro ao criar usuário' });
        }
      }
    } catch (error) {
      addToast({ type: 'error', message: 'Erro ao processar requisição' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={user ? 'Editar Usuário' : 'Novo Usuário'}
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            {user ? 'Salvar' : 'Criar'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nome"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          error={errors.name}
          required
        />

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.email}
          required
        />

        <Input
          label="Unidade"
          value={formData.unit}
          onChange={(e) => handleChange('unit', e.target.value)}
          error={errors.unit}
          required
        />

        {!user && (
          <>
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Senha <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className={`block w-full px-4 py-2 text-base border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.password
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                  }`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 10.5a2 2 0 002.83 2.83" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.88 9.88A3 3 0 0112 9a3 3 0 013 3c0 .37-.07.72-.2 1.05" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6.23 6.23C4.7 7.32 3.48 8.9 2.5 11c2.5 5 6 7 9.5 7 1.44 0 2.8-.31 4.07-.9" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.77 17.77C19.3 16.68 20.52 15.1 21.5 13c-2.5-5-6-7-9.5-7-.5 0-.99.04-1.45.12" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
                      <circle cx="12" cy="12" r="3" strokeWidth={2} />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
              {!errors.password && <p className="mt-1 text-sm text-gray-500">Mínimo de 6 caracteres</p>}
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirmar Senha <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className={`block w-full px-4 py-2 text-base border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.confirmPassword
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                  }`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                  aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showConfirmPassword ? (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 10.5a2 2 0 002.83 2.83" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.88 9.88A3 3 0 0112 9a3 3 0 013 3c0 .37-.07.72-.2 1.05" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6.23 6.23C4.7 7.32 3.48 8.9 2.5 11c2.5 5 6 7 9.5 7 1.44 0 2.8-.31 4.07-.9" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.77 17.77C19.3 16.68 20.52 15.1 21.5 13c-2.5-5-6-7-9.5-7-.5 0-.99.04-1.45.12" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
                      <circle cx="12" cy="12" r="3" strokeWidth={2} />
                    </svg>
                  )}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
            </div>
          </>
        )}

        <Select
          label="Perfil"
          value={formData.role}
          onChange={(e) => handleChange('role', e.target.value as UserRole)}
          options={[
            { value: UserRole.ADMIN, label: 'Administrador' },
            { value: UserRole.USER, label: 'Usuário' },
          ]}
          disabled={!!user}
        />

        {user && (
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value as UserStatus)}
            options={[
              { value: UserStatus.ACTIVE, label: 'Ativo' },
              { value: UserStatus.INACTIVE, label: 'Inativo' },
            ]}
          />
        )}
      </form>
    </Modal>
  );
}
