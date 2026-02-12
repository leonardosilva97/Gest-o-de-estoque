// Page: Requisições (USER/ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Table, { type Column } from '../components/Table';
import Input from '../components/Input';
import Select from '../components/Select';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import Modal from '../components/Modal';

import { useAuthStore } from '../../store/authStore';
import { useRequisitionStore } from '../../store/requisitionStore';
import { useItemStore } from '../../store/itemStore';
import { RequisitionStatus, type Requisition } from '../../domain/entities/Requisition';
import { ItemCategory, type Item } from '../../domain/entities/Item';
import { requisitionGateway } from '../../gateways/RequisitionGateway';
import { itemGateway } from '../../gateways/ItemGateway';
import { RequisitionAdapter } from '../../adapters/RequisitionAdapter';
import { ItemAdapter } from '../../adapters/ItemAdapter';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { UserRole } from '../../domain/entities/User';
import { createRequisitionUseCase } from '../../usecases/requisition/CreateRequisitionUseCase';
import { approveRequisitionUseCase } from '../../usecases/requisition/ApproveRequisitionUseCase';
import { rejectRequisitionUseCase } from '../../usecases/requisition/RejectRequisitionUseCase';
import { completeRequisitionUseCase } from '../../usecases/requisition/CompleteRequisitionUseCase';
import { useToastStore } from '../../store/toastStore';
import { useDialogStore } from '../../store/dialogStore';

export default function RequisitionsPage() {
  const { user } = useAuthStore();
  const { requisitions, setRequisitions, setLoading, isLoading } = useRequisitionStore();
  const { items, setItems } = useItemStore();
  const { addToast } = useToastStore();
  const { prompt } = useDialogStore();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedItems, setSelectedItems] = useState<Array<{ itemId: string; quantity: number }>>([]);
  const [observations, setObservations] = useState('');
  const [itemErrors, setItemErrors] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await requisitionGateway.getAll();
      setRequisitions(RequisitionAdapter.toDomainList(resp.data || []));
    } catch (e: any) {
      console.error('Erro ao carregar requisições:', e);
      setError(e?.message || 'Erro ao carregar requisições');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadItems = async () => {
    try {
      const resp = await itemGateway.getActive();
      setItems(ItemAdapter.toDomainList(resp.data || []));
    } catch (e) {
      // ignore
    }
  };

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    const isAdmin = user?.role === UserRole.ADMIN;
    return requisitions
      .filter((r) => (isAdmin ? true : r.requestingUserId === user?.id))
      .filter((r) => {
        const matchesSearch =
          !s ||
          r.id.toLowerCase().includes(s) ||
          r.requestingUnit.toLowerCase().includes(s) ||
          (r.requestingUserName?.toLowerCase().includes(s) ?? false);
        const matchesStatus = !status || r.status === status;
        return matchesSearch && matchesStatus;
      });
  }, [requisitions, search, status, user]);

  const isAdmin = user?.role === UserRole.ADMIN;

  const columns: Column<Requisition>[] = [
    { key: 'id', header: 'ID' },
    { key: 'requestingUnit', header: 'Unidade' },
    { key: 'category', header: 'Categoria' },
    { key: 'items', header: 'Itens', render: (r) => r.items.length },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} size="sm" /> },
    { key: 'createdAt', header: 'Criada em', render: (r) => formatDateTime(r.createdAt) },
    ...(isAdmin
      ? [
          {
            key: 'actions',
            header: 'Ações',
            render: (r: Requisition) => (
              <div className="flex gap-2">
                {r.status === RequisitionStatus.PENDING && (
                  <>
                    <button
                      className="text-green-600 hover:text-green-800 text-sm font-medium"
                      onClick={() => handleApprove(r)}
                    >
                      Aprovar
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                      onClick={() => handleReject(r)}
                    >
                      Reprovar
                    </button>
                  </>
                )}
                {(r.status === RequisitionStatus.APPROVED || r.status === RequisitionStatus.IN_PROGRESS) && (
                  <button
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    onClick={() => handleComplete(r)}
                  >
                    Concluir
                  </button>
                )}
              </div>
            ),
          } as Column<Requisition>,
        ]
      : []),
  ];

  const openModal = () => {
    setSelectedCategory('');
    setSelectedItems([]);
    setObservations('');
    setFormError(null);
    setItemErrors(null);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const addItemRow = () => {
    setSelectedItems([...selectedItems, { itemId: '', quantity: 1 }]);
  };

  const updateItemRow = (index: number, changes: Partial<{ itemId: string; quantity: number }>) => {
    setSelectedItems(selectedItems.map((row, i) => (i === index ? { ...row, ...changes } : row)));
  };

  const removeItemRow = (index: number) => {
    setSelectedItems(selectedItems.filter((_, i) => i !== index));
  };

  const availableItems = useMemo(() => {
    if (!selectedCategory) return items;
    return items.filter((it) => it.category === selectedCategory);
  }, [items, selectedCategory]);

  const itemsById = useMemo(
    () => new Map(items.map((it) => [it.id, it])),
    [items]
  );

  const requisitionTotal = useMemo(() => {
    return selectedItems.reduce((sum, row) => {
      const it = itemsById.get(row.itemId);
      const unit = it?.unitPrice ?? 0;
      return sum + unit * (row.quantity || 0);
    }, 0);
  }, [selectedItems, itemsById]);

  const validateRequisition = () => {
    if (!selectedCategory) {
      setFormError('Selecione uma categoria');
      return false;
    }
    const cleanItems = selectedItems.filter((it) => it.itemId && it.quantity > 0);
    if (cleanItems.length === 0) {
      setItemErrors('Adicione pelo menos um item com quantidade válida');
      return false;
    }
    const ids = cleanItems.map((it) => it.itemId);
    const hasDuplicate = ids.some((id, idx) => ids.indexOf(id) !== idx);
    if (hasDuplicate) {
      setItemErrors('Há itens duplicados. Remova ou ajuste as quantidades.');
      return false;
    }
    setItemErrors(null);
    return true;
  };

  const handleCreate = async () => {
    if (!user) return;
    setFormError(null);
    if (!validateRequisition()) return;
    try {
      const cleanItems = selectedItems.filter((it) => it.itemId && it.quantity > 0);
      const result = await createRequisitionUseCase.execute({
        requestingUnit: user.unit,
        requestingUserId: user.id,
        requestingUserName: user.name,
        category: selectedCategory || ItemCategory.EXPEDIENTE,
        items: cleanItems,
        observations,
      });
      if (!result.success || !result.requisition) {
        setFormError(result.error || 'Erro ao criar requisicao');
        return;
      }
      setRequisitions([result.requisition, ...requisitions]);
      closeModal();
      addToast({ type: 'success', message: 'Requisição criada com sucesso' });
    } catch (e: any) {
      setFormError(e?.message || 'Erro ao criar requisicao');
    }
  };

  const canSubmitRequisition =
    !!selectedCategory &&
    selectedItems.some((it) => it.itemId && it.quantity > 0) &&
    availableItems.length > 0;

  const handleApprove = async (req: Requisition) => {
    try {
      const result = await approveRequisitionUseCase.execute({
        requisitionId: req.id,
        reviewedBy: user?.id,
        reviewedByName: user?.name,
      });
      if (!result.success || !result.requisition) {
        addToast({ type: 'error', message: result.error || 'Erro ao aprovar requisicao' });
        return;
      }
      setRequisitions(requisitions.map((r) => (r.id === req.id ? result.requisition! : r)));
      addToast({ type: 'success', message: 'Requisição aprovada' });
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao aprovar requisicao' });
    }
  };

  const handleReject = async (req: Requisition) => {
    const reason = await prompt({
      title: 'Reprovar requisição',
      message: 'Informe o motivo da reprovação (mín. 10 caracteres).',
      confirmText: 'Reprovar',
      cancelText: 'Cancelar',
      placeholder: 'Descreva o motivo...',
      label: 'Motivo',
    });
    if (!reason) return;
    try {
      const result = await rejectRequisitionUseCase.execute({
        requisitionId: req.id,
        rejectionReason: reason,
        reviewedBy: user?.id,
        reviewedByName: user?.name,
      });
      if (!result.success || !result.requisition) {
        addToast({ type: 'error', message: result.error || 'Erro ao reprovar requisicao' });
        return;
      }
      setRequisitions(requisitions.map((r) => (r.id === req.id ? result.requisition! : r)));
      addToast({ type: 'success', message: 'Requisição reprovada' });
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao reprovar requisicao' });
    }
  };

  const handleComplete = async (req: Requisition) => {
    try {
      const result = await completeRequisitionUseCase.execute({ requisitionId: req.id });
      if (!result.success || !result.requisition) {
        addToast({ type: 'error', message: result.error || 'Erro ao concluir requisicao' });
        return;
      }
      setRequisitions(requisitions.map((r) => (r.id === req.id ? result.requisition! : r)));
      addToast({ type: 'success', message: 'Requisição concluída' });
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao concluir requisicao' });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={user?.role === UserRole.ADMIN ? 'Requisições (Visão Admin)' : 'Minhas Requisições'}
        description="Acompanhe o status das requisições"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>
            {user?.role !== UserRole.ADMIN && (
              <Button onClick={openModal}>+ Nova Requisição</Button>
            )}
          </div>
        }
      />

      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{error}</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input placeholder="Buscar por ID, unidade ou solicitante..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <Select
            placeholder="Todos os status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { value: RequisitionStatus.PENDING, label: 'Pendente' },
              { value: RequisitionStatus.APPROVED, label: 'Aprovada' },
              { value: RequisitionStatus.REJECTED, label: 'Reprovada' },
              { value: RequisitionStatus.IN_PROGRESS, label: 'Em Andamento' },
              { value: RequisitionStatus.COMPLETED, label: 'Concluída' },
            ]}
          />
        </div>
      </div>

      <Table
        columns={columns}
        data={filtered}
        keyExtractor={(r) => r.id}
        isLoading={isLoading}
        emptyMessage="Nenhuma requisição encontrada"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Nova Requisição"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancelar</Button>
            <Button onClick={handleCreate} disabled={!canSubmitRequisition}>Criar</Button>
          </>
        }
        size="lg"
      >
        <div className="space-y-4">
          {formError && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{formError}</div>
          )}
          <Select
            label="Categoria"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            options={[
              { value: ItemCategory.EXPEDIENTE, label: 'Expediente' },
              { value: ItemCategory.LIMPEZA, label: 'Limpeza' },
              { value: ItemCategory.ALIMENTICIOS, label: 'Alimentícios' },
            ]}
          />
          {selectedCategory && availableItems.length === 0 && (
            <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded p-3">
              Nenhum item ativo nesta categoria.
            </p>
          )}
          <Input
            label="Observações"
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
          />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-700">Itens</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={addItemRow}
                disabled={!selectedCategory}
              >
                + Adicionar Item
              </Button>
            </div>
            {selectedItems.length === 0 && (
              <p className="text-sm text-gray-500">Nenhum item adicionado.</p>
            )}
            {itemErrors && (
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{itemErrors}</div>
            )}
            {selectedItems.map((row, index) => (
              <div key={`${index}`} className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end">
                <div className="md:col-span-4">
                  <Select
                    value={row.itemId}
                    onChange={(e) => updateItemRow(index, { itemId: e.target.value })}
                    options={availableItems.map((it: Item) => ({
                      value: it.id,
                      label: `${it.code} - ${it.description}`,
                    }))}
                    placeholder="Selecione um item"
                  />
                </div>
                <div className="md:col-span-1">
                  <Input
                    type="number"
                    min={1}
                    value={row.quantity}
                    onChange={(e) => updateItemRow(index, { quantity: Number(e.target.value) })}
                  />
                </div>
                <div className="md:col-span-1">
                  <Button variant="ghost" onClick={() => removeItemRow(index)}>Remover</Button>
                </div>
                {row.itemId && (
                  <div className="md:col-span-6 text-xs text-gray-500">
                    Valor unitário: {formatCurrency(itemsById.get(row.itemId)?.unitPrice || 0)} ·
                    Total: {formatCurrency((itemsById.get(row.itemId)?.unitPrice || 0) * (row.quantity || 0))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 text-sm text-gray-700">
              Total estimado: <strong>{formatCurrency(requisitionTotal)}</strong>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
