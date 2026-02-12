// Page: Fornecedores (ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Table, { type Column } from '../../components/Table';
import Input from '../../components/Input';
import Select from '../../components/Select';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

import { useSupplierStore } from '../../../store/supplierStore';
import { type Supplier, SupplierStatus } from '../../../domain/entities/Supplier';
import { ItemCategory } from '../../../domain/entities/Item';
import { supplierGateway } from '../../../gateways/SupplierGateway';
import { SupplierAdapter } from '../../../adapters/SupplierAdapter';
import { createSupplier } from '../../../usecases/supplier/CreateSupplierUseCase';
import { updateSupplier } from '../../../usecases/supplier/UpdateSupplierUseCase';
import { formatCNPJ, formatDate, formatDateTime, truncate } from '../../../utils/formatters';
import { isValidCNPJ } from '../../../utils/validators';
import { useToastStore } from '../../../store/toastStore';
import { useDialogStore } from '../../../store/dialogStore';

export default function SuppliersPage() {
  const { suppliers, setSuppliers, isLoading, setLoading, error, setError } = useSupplierStore();
  const { addToast } = useToastStore();
  const { confirm } = useDialogStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    companyName: '',
    cnpj: '',
    contact: '',
    category: '' as ItemCategory | '',
    contractStart: '',
    contractEnd: '',
  });

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await supplierGateway.getAll();
      setSuppliers(SupplierAdapter.toDomainList(resp.data || []));
    } catch (e: any) {
      console.error('Erro ao carregar fornecedores:', e);
      setError(e?.message || 'Erro ao carregar fornecedores');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return suppliers.filter((sp) => {
      const matchesSearch =
        !s ||
        sp.companyName.toLowerCase().includes(s) ||
        sp.cnpj.replace(/\D/g, '').includes(s.replace(/\D/g, '')) ||
        sp.contact.toLowerCase().includes(s);
      const matchesCategory = !category || sp.category === category;
      const matchesStatus = !status || sp.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [suppliers, search, category, status]);

  const columns: Column<Supplier>[] = [
    { key: 'companyName', header: 'Razão social', render: (sp) => truncate(sp.companyName, 48) },
    { key: 'cnpj', header: 'CNPJ', render: (sp) => formatCNPJ(sp.cnpj) },
    { key: 'contact', header: 'Contato' },
    { key: 'category', header: 'Categoria' },
    { key: 'contractEnd', header: 'Vigência até', render: (sp) => formatDate(sp.contractEnd) },
    { key: 'status', header: 'Status', render: (sp) => <StatusBadge status={sp.status} size="sm" /> },
    { key: 'updatedAt', header: 'Atualizado em', render: (sp) => formatDateTime(sp.updatedAt) },
    {
      key: 'actions',
      header: 'Ações',
      render: (sp) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            onClick={() => openModal(sp)}
          >
            Editar
          </button>
          <button
            className={`text-sm font-medium ${sp.status === SupplierStatus.ACTIVE ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'}`}
            onClick={() => handleToggleStatus(sp)}
          >
            {sp.status === SupplierStatus.ACTIVE ? 'Desativar' : 'Ativar'}
          </button>
        </div>
      ),
    },
  ];

  const openModal = (supplier?: Supplier) => {
    setEditingSupplier(supplier || null);
    setFormErrors({});
    if (supplier) {
      setFormData({
        companyName: supplier.companyName,
        cnpj: supplier.cnpj,
        contact: supplier.contact,
        category: supplier.category,
        contractStart: new Date(supplier.contractStart).toISOString().slice(0, 10),
        contractEnd: new Date(supplier.contractEnd).toISOString().slice(0, 10),
      });
    } else {
      setFormData({
        companyName: '',
        cnpj: '',
        contact: '',
        category: '',
        contractStart: '',
        contractEnd: '',
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingSupplier(null);
    setIsModalOpen(false);
  };

  const handleToggleStatus = async (supplier: Supplier) => {
    const confirmText =
      supplier.status === SupplierStatus.ACTIVE
        ? `Desativar o fornecedor ${supplier.companyName}?`
        : `Ativar o fornecedor ${supplier.companyName}?`;
    const ok = await confirm({
      title: 'Confirmar ação',
      message: confirmText,
      confirmText: 'Confirmar',
      cancelText: 'Cancelar',
    });
    if (!ok) return;
    try {
      const resp = supplier.status === SupplierStatus.ACTIVE
        ? await supplierGateway.deactivate(supplier.id)
        : await supplierGateway.activate(supplier.id);
      const updated = SupplierAdapter.safeToDomain(resp.data);
      if (updated) {
        setSuppliers(suppliers.map((sp) => (sp.id === updated.id ? updated : sp)));
        addToast({ type: 'success', message: 'Status do fornecedor atualizado' });
      }
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao alterar status' });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.companyName.trim()) errors.companyName = 'Razão social é obrigatória';
    if (!formData.cnpj.trim() || !isValidCNPJ(formData.cnpj)) errors.cnpj = 'CNPJ inválido';
    if (!formData.contact.trim()) errors.contact = 'Contato é obrigatório';
    if (!formData.category) errors.category = 'Categoria é obrigatória';
    if (!formData.contractStart) errors.contractStart = 'Data de início é obrigatória';
    if (!formData.contractEnd) errors.contractEnd = 'Data de fim é obrigatória';
    if (formData.contractStart && formData.contractEnd) {
      const start = new Date(formData.contractStart);
      const end = new Date(formData.contractEnd);
      if (end <= start) errors.contractEnd = 'Data de fim deve ser posterior ao início';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setFormErrors({});

    const payload = {
      companyName: formData.companyName,
      cnpj: formData.cnpj,
      contact: formData.contact,
      category: formData.category as ItemCategory,
      contractStart: new Date(formData.contractStart),
      contractEnd: new Date(formData.contractEnd),
    };

    try {
      if (editingSupplier) {
        const result = await updateSupplier(
          { supplierId: editingSupplier.id, ...payload },
          supplierGateway
        );
        if (!result.success || !result.supplier) {
          addToast({ type: 'error', message: result.error || 'Erro ao atualizar fornecedor' });
        } else {
          setSuppliers(suppliers.map((sp) => (sp.id === result.supplier!.id ? result.supplier! : sp)));
          closeModal();
          addToast({ type: 'success', message: 'Fornecedor atualizado com sucesso' });
        }
      } else {
        const result = await createSupplier(payload, supplierGateway);
        if (!result.success || !result.supplier) {
          addToast({ type: 'error', message: result.error || 'Erro ao criar fornecedor' });
        } else {
          setSuppliers([...suppliers, result.supplier]);
          closeModal();
          addToast({ type: 'success', message: 'Fornecedor criado com sucesso' });
        }
      }
    } catch (err: any) {
      setFormErrors({ general: err.message || 'Erro ao salvar' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fornecedores"
        description="Consulta e gestão de fornecedores"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>
            <Button onClick={() => openModal()}>+ Novo Fornecedor</Button>
          </div>
        }
      />

      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{error}</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="Buscar por razão social, CNPJ ou contato..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <Select
            placeholder="Todas as categorias"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: ItemCategory.EXPEDIENTE, label: 'Expediente' },
              { value: ItemCategory.LIMPEZA, label: 'Limpeza' },
              { value: ItemCategory.ALIMENTICIOS, label: 'Alimentícios' },
            ]}
          />
          <Select
            placeholder="Todos os status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { value: SupplierStatus.ACTIVE, label: 'Ativo' },
              { value: SupplierStatus.INACTIVE, label: 'Inativo' },
            ]}
          />
        </div>
      </div>

      <Table
        columns={columns}
        data={filtered}
        keyExtractor={(sp) => sp.id}
        isLoading={isLoading}
        emptyMessage="Nenhum fornecedor encontrado"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingSupplier ? 'Editar Fornecedor' : 'Novo Fornecedor'}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancelar</Button>
            <Button form="supplier-form" type="submit" isLoading={isSubmitting}>
              {editingSupplier ? 'Salvar' : 'Criar'}
            </Button>
          </>
        }
      >
        <form id="supplier-form" onSubmit={handleSubmit} className="space-y-4">
          {formErrors.general && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{formErrors.general}</div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="companyName"
              label="Razão Social"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              error={formErrors.companyName}
              required
            />
            <Input
              name="cnpj"
              label="CNPJ"
              value={formData.cnpj}
              onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
              error={formErrors.cnpj}
              required
              helperText="Formato livre. Validamos automaticamente."
            />
            <Input
              name="contact"
              label="Contato"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              error={formErrors.contact}
              required
              helperText="Telefone ou e-mail."
            />
            <Select
              name="category"
              label="Categoria"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as ItemCategory })}
              error={formErrors.category}
              placeholder="Selecione"
              options={[
                { value: ItemCategory.EXPEDIENTE, label: 'Expediente' },
                { value: ItemCategory.LIMPEZA, label: 'Limpeza' },
                { value: ItemCategory.ALIMENTICIOS, label: 'Alimentícios' },
              ]}
            />
            <Input
              name="contractStart"
              label="Início do Contrato"
              type="date"
              value={formData.contractStart}
              onChange={(e) => setFormData({ ...formData, contractStart: e.target.value })}
              error={formErrors.contractStart}
              required
            />
            <Input
              name="contractEnd"
              label="Fim do Contrato"
              type="date"
              value={formData.contractEnd}
              onChange={(e) => setFormData({ ...formData, contractEnd: e.target.value })}
              error={formErrors.contractEnd}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
