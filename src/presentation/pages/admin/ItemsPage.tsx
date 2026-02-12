// Page: Itens Licitados (ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Table, { type Column } from '../../components/Table';
import Input from '../../components/Input';
import Select from '../../components/Select';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

import { useItemStore } from '../../../store/itemStore';
import { useSupplierStore } from '../../../store/supplierStore';
import { type Item, ItemCategory, ItemStatus, UnitOfMeasure } from '../../../domain/entities/Item';
import type { Supplier } from '../../../domain/entities/Supplier';
import { itemGateway } from '../../../gateways/ItemGateway';
import { supplierGateway } from '../../../gateways/SupplierGateway';
import { ItemAdapter } from '../../../adapters/ItemAdapter';
import { SupplierAdapter } from '../../../adapters/SupplierAdapter';
import { createItem } from '../../../usecases/item/CreateItemUseCase';
import { updateItem } from '../../../usecases/item/UpdateItemUseCase';
import { formatCurrency, formatDateTime, truncate } from '../../../utils/formatters';
import { useToastStore } from '../../../store/toastStore';
import { useDialogStore } from '../../../store/dialogStore';

export default function ItemsPage() {
  const { items, setItems, isLoading, setLoading, error, setError } = useItemStore();
  const { suppliers, setSuppliers } = useSupplierStore();
  const { addToast } = useToastStore();
  const { confirm } = useDialogStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    code: '',
    description: '',
    category: '' as ItemCategory | '',
    supplierId: '',
    unitOfMeasure: '' as UnitOfMeasure | '',
    unitPrice: 0,
    minimumStock: '',
  });

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await itemGateway.getAll();
      setItems(ItemAdapter.toDomainList(resp.data || []));
      const suppliersResp = await supplierGateway.getAll();
      setSuppliers(SupplierAdapter.toDomainList(suppliersResp.data || []));
    } catch (e: any) {
      console.error('Erro ao carregar itens:', e);
      setError(e?.message || 'Erro ao carregar itens');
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
    return items.filter((it) => {
      const matchesSearch = !s || it.code.toLowerCase().includes(s) || it.description.toLowerCase().includes(s);
      const matchesCategory = !category || it.category === category;
      const matchesStatus = !status || it.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, search, category, status]);

  const supplierById = useMemo(
    () => new Map(suppliers.map((sp) => [sp.id, sp])),
    [suppliers]
  );

  const openModal = (item?: Item) => {
    setEditingItem(item || null);
    setFormErrors({});
    if (item) {
      setFormData({
        code: item.code,
        description: item.description,
        category: item.category,
        supplierId: item.supplierId,
        unitOfMeasure: item.unitOfMeasure,
        unitPrice: item.unitPrice,
        minimumStock: item.minimumStock !== undefined ? String(item.minimumStock) : '',
      });
    } else {
      setFormData({
        code: '',
        description: '',
        category: '',
        supplierId: '',
        unitOfMeasure: '',
        unitPrice: 0,
        minimumStock: '',
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const handleToggleStatus = async (item: Item) => {
    const confirmText =
      item.status === ItemStatus.ACTIVE
        ? `Desativar o item ${item.code}?`
        : `Ativar o item ${item.code}?`;
    const ok = await confirm({
      title: 'Confirmar ação',
      message: confirmText,
      confirmText: 'Confirmar',
      cancelText: 'Cancelar',
    });
    if (!ok) return;
    try {
      const resp = item.status === ItemStatus.ACTIVE
        ? await itemGateway.deactivate(item.id)
        : await itemGateway.activate(item.id);
      const updated = ItemAdapter.safeToDomain(resp.data);
      if (updated) {
        setItems(items.map((it) => (it.id === updated.id ? updated : it)));
        addToast({ type: 'success', message: 'Status do item atualizado' });
      }
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao alterar status' });
    }
  };

  const columns: Column<Item>[] = [
    { key: 'code', header: 'Código' },
    {
      key: 'description',
      header: 'Descrição',
      render: (it) => truncate(it.description, 60),
    },
    { key: 'category', header: 'Categoria' },
    {
      key: 'supplierId',
      header: 'Fornecedor',
      render: (it) => supplierById.get(it.supplierId)?.companyName || it.supplierId,
    },
    { key: 'unitOfMeasure', header: 'Unidade' },
    {
      key: 'unitPrice',
      header: 'Valor',
      render: (it) => formatCurrency(it.unitPrice),
    },
    {
      key: 'status',
      header: 'Status',
      render: (it) => <StatusBadge status={it.status} size="sm" />,
    },
    {
      key: 'updatedAt',
      header: 'Atualizado em',
      render: (it) => formatDateTime(it.updatedAt),
    },
    {
      key: 'actions',
      header: 'Ações',
      render: (it) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            onClick={() => openModal(it)}
          >
            Editar
          </button>
          <button
            className={`text-sm font-medium ${it.status === ItemStatus.ACTIVE ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'}`}
            onClick={() => handleToggleStatus(it)}
          >
            {it.status === ItemStatus.ACTIVE ? 'Desativar' : 'Ativar'}
          </button>
        </div>
      ),
    },
  ];

  const supplierOptions = suppliers.map((sp: Supplier) => ({
    value: sp.id,
    label: sp.companyName,
  }));

  const unitOptions = Object.values(UnitOfMeasure).map((u) => ({
    value: u,
    label: u,
  }));

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.code.trim()) errors.code = 'Código é obrigatório';
    if (!formData.description.trim()) errors.description = 'Descrição é obrigatória';
    if (!formData.category) errors.category = 'Categoria é obrigatória';
    if (!formData.supplierId) errors.supplierId = 'Fornecedor é obrigatório';
    if (!formData.unitOfMeasure) errors.unitOfMeasure = 'Unidade de medida é obrigatória';
    if (!formData.unitPrice || formData.unitPrice <= 0) errors.unitPrice = 'Valor deve ser maior que zero';
    if (formData.minimumStock !== '' && Number(formData.minimumStock) < 0) {
      errors.minimumStock = 'Estoque mínimo não pode ser negativo';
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
      code: formData.code,
      description: formData.description,
      category: formData.category as ItemCategory,
      supplierId: formData.supplierId,
      unitOfMeasure: formData.unitOfMeasure as UnitOfMeasure,
      unitPrice: Number(formData.unitPrice),
      minimumStock: formData.minimumStock !== '' ? Number(formData.minimumStock) : undefined,
    };

    try {
      if (editingItem) {
        const result = await updateItem(
          { itemId: editingItem.id, ...payload },
          itemGateway
        );
        if (!result.success || !result.item) {
          addToast({ type: 'error', message: result.error || 'Erro ao atualizar item' });
        } else {
          setItems(items.map((it) => (it.id === result.item!.id ? result.item! : it)));
          closeModal();
          addToast({ type: 'success', message: 'Item atualizado com sucesso' });
        }
      } else {
        const result = await createItem(payload, itemGateway);
        if (!result.success || !result.item) {
          addToast({ type: 'error', message: result.error || 'Erro ao criar item' });
        } else {
          setItems([...items, result.item]);
          closeModal();
          addToast({ type: 'success', message: 'Item criado com sucesso' });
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
        title="Itens Licitados"
        description="Consulta e gestão do catálogo de itens licitados"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>
            <Button onClick={() => openModal()}>+ Novo Item</Button>
          </div>
        }
      />

      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{error}</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="Buscar por código/descrição..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
              { value: ItemStatus.ACTIVE, label: 'Ativo' },
              { value: ItemStatus.INACTIVE, label: 'Inativo' },
            ]}
          />
        </div>
      </div>

      <Table
        columns={columns}
        data={filtered}
        keyExtractor={(it) => it.id}
        isLoading={isLoading}
        emptyMessage="Nenhum item encontrado"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? 'Editar Item' : 'Novo Item'}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancelar</Button>
            <Button form="item-form" type="submit" isLoading={isSubmitting}>
              {editingItem ? 'Salvar' : 'Criar'}
            </Button>
          </>
        }
      >
        <form id="item-form" onSubmit={handleSubmit} className="space-y-4">
          {formErrors.general && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{formErrors.general}</div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="code"
              label="Código"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              error={formErrors.code}
              required
            />
            <Input
              name="description"
              label="Descrição"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              error={formErrors.description}
              required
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
            <Select
              name="supplierId"
              label="Fornecedor"
              required
              value={formData.supplierId}
              onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
              error={formErrors.supplierId}
              placeholder="Selecione"
              options={supplierOptions}
            />
            <Select
              name="unitOfMeasure"
              label="Unidade de Medida"
              required
              value={formData.unitOfMeasure}
              onChange={(e) => setFormData({ ...formData, unitOfMeasure: e.target.value as UnitOfMeasure })}
              error={formErrors.unitOfMeasure}
              placeholder="Selecione"
              options={unitOptions}
            />
            <Input
              name="unitPrice"
              label="Valor Unitário"
              type="number"
              step="0.01"
              value={formData.unitPrice}
              onChange={(e) => setFormData({ ...formData, unitPrice: Number(e.target.value) })}
              error={formErrors.unitPrice}
              required
            />
            <Input
              name="minimumStock"
              label="Estoque Mínimo"
              type="number"
              step="1"
              value={formData.minimumStock}
              onChange={(e) => setFormData({ ...formData, minimumStock: e.target.value })}
              error={formErrors.minimumStock}
              helperText="Opcional. Usado para alerta de estoque crítico."
            />
          </div>
          <div className="text-sm text-gray-600">
            Prévia do valor: <strong>{formatCurrency(formData.unitPrice || 0)}</strong>
          </div>
        </form>
      </Modal>
    </div>
  );
}
