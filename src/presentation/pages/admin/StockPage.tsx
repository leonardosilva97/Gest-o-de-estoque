// Page: Estoque (ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Table, { type Column } from '../../components/Table';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Select from '../../components/Select';
import Modal from '../../components/Modal';

import { useStockStore } from '../../../store/stockStore';
import { useItemStore } from '../../../store/itemStore';
import type { StockBalance, StockMovement } from '../../../domain/entities/Stock';
import { stockGateway } from '../../../gateways/StockGateway';
import { itemGateway } from '../../../gateways/ItemGateway';
import { StockAdapter } from '../../../adapters/StockAdapter';
import { ItemAdapter } from '../../../adapters/ItemAdapter';
import { formatDateTime, truncate } from '../../../utils/formatters';
import { registerStockEntryUseCase } from '../../../usecases/stock/RegisterStockEntryUseCase';
import { registerStockAdjustmentUseCase } from '../../../usecases/stock/RegisterStockAdjustmentUseCase';
import { registerStockExitUseCase } from '../../../usecases/stock/RegisterStockExitUseCase';

export default function StockPage() {
  const { balances, movements, setBalances, setMovements, setLoading, isLoading } = useStockStore();
  const { items, setItems } = useItemStore();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [movementType, setMovementType] = useState<'ENTRY' | 'EXIT' | 'ADJUSTMENT'>('ENTRY');
  const [formError, setFormError] = useState<string | null>(null);
  const [formItemId, setFormItemId] = useState('');
  const [formQuantity, setFormQuantity] = useState<number>(0);
  const [formReason, setFormReason] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [itemsResp, balancesResp, movResp] = await Promise.all([
        itemGateway.getAll(),
        stockGateway.getAllBalances(),
        stockGateway.getAllMovements(),
      ]);
      setItems(ItemAdapter.toDomainList(itemsResp.data || []));
      setBalances(StockAdapter.balanceToDomainList(balancesResp.data || []));
      setMovements(StockAdapter.movementToDomainList(movResp.data || []));
    } catch (e: any) {
      console.error('Erro ao carregar estoque:', e);
      setError(e?.message || 'Erro ao carregar estoque');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const itemById = useMemo(() => new Map(items.map((it) => [it.id, it])), [items]);
  const filteredBalances = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return balances;
    return balances.filter((b) => {
      const it = itemById.get(b.itemId);
      return (
        b.itemId.includes(s) ||
        (it?.code?.toLowerCase().includes(s) ?? false) ||
        (it?.description?.toLowerCase().includes(s) ?? false)
      );
    });
  }, [balances, search, itemById]);

  const criticalCount = useMemo(
    () => balances.filter((b) => (b.minimumQuantity ?? 0) > 0 && b.quantity < (b.minimumQuantity ?? 0)).length,
    [balances]
  );

  const balanceColumns: Column<StockBalance>[] = [
    {
      key: 'item',
      header: 'Item',
      render: (b) => {
        const it = itemById.get(b.itemId);
        return it ? `${it.code} - ${truncate(it.description, 45)}` : `Item ${b.itemId}`;
      },
    },
    { key: 'quantity', header: 'Saldo' },
    { key: 'minimumQuantity', header: 'Mínimo', render: (b) => b.minimumQuantity ?? '-' },
    {
      key: 'lastMovementAt',
      header: 'Últ. mov.',
      render: (b) => formatDateTime(b.lastMovementAt),
    },
    {
      key: 'risk',
      header: 'Alerta',
      render: (b) => {
        const min = b.minimumQuantity ?? 0;
        const isCritical = min > 0 && b.quantity < min;
        return (
          <span className={isCritical ? 'text-red-700 font-medium' : 'text-gray-600'}>
            {isCritical ? 'Crítico' : 'OK'}
          </span>
        );
      },
    },
  ];

  const movementColumns: Column<StockMovement>[] = [
    { key: 'createdAt', header: 'Data', render: (m) => formatDateTime(m.createdAt) },
    { key: 'type', header: 'Tipo' },
    {
      key: 'itemId',
      header: 'Item',
      render: (m) => {
        const it = itemById.get(m.itemId);
        return it ? `${it.code}` : m.itemId;
      },
    },
    { key: 'quantity', header: 'Qtd.' },
    { key: 'reason', header: 'Motivo', render: (m) => truncate(m.reason, 50) },
  ];

  const lastMovements = useMemo(
    () => [...movements].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 20),
    [movements]
  );

  const openModal = (type: 'ENTRY' | 'EXIT' | 'ADJUSTMENT') => {
    setMovementType(type);
    setFormItemId('');
    setFormQuantity(0);
    setFormReason('');
    setFormError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const validateMovement = () => {
    const errors: Record<string, string> = {};
    if (!formItemId) errors.itemId = 'Selecione um item';
    if (movementType === 'ADJUSTMENT') {
      if (formQuantity === 0) errors.quantity = 'Quantidade não pode ser zero';
    } else {
      if (!formQuantity || formQuantity <= 0) errors.quantity = 'Quantidade deve ser maior que zero';
    }
    if (!formReason.trim()) errors.reason = 'Motivo é obrigatório';
    if (movementType === 'ADJUSTMENT' && formReason.trim().length < 10) {
      errors.reason = 'Ajustes exigem motivo com pelo menos 10 caracteres';
    } else if (formReason.trim().length < 5) {
      errors.reason = 'Motivo deve ter pelo menos 5 caracteres';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitMovement = async () => {
    setFormError(null);
    if (!validateMovement()) return;
    try {
      if (movementType === 'ENTRY') {
        const result = await registerStockEntryUseCase.execute({
          itemId: formItemId,
          quantity: formQuantity,
          reason: formReason,
        });
        if (!result.success) {
          setFormError(result.error || 'Erro ao registrar entrada');
          return;
        }
      } else if (movementType === 'EXIT') {
        const result = await registerStockExitUseCase.execute({
          itemId: formItemId,
          quantity: formQuantity,
          reason: formReason,
        });
        if (!result.success) {
          setFormError(result.error || 'Erro ao registrar saída');
          return;
        }
      } else {
        const result = await registerStockAdjustmentUseCase.execute({
          itemId: formItemId,
          quantity: formQuantity,
          reason: formReason,
        });
        if (!result.success) {
          setFormError(result.error || 'Erro ao registrar ajuste');
          return;
        }
      }

      await load();
      closeModal();
    } catch (e: any) {
      setFormError(e?.message || 'Erro ao registrar movimentação');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Estoque"
        description={`Saldos e movimentações (alertas críticos: ${criticalCount})`}
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>
            <Button onClick={() => openModal('ENTRY')}>+ Entrada</Button>
            <Button onClick={() => openModal('EXIT')} variant="secondary">+ Saída</Button>
            <Button onClick={() => openModal('ADJUSTMENT')} variant="secondary">+ Ajuste</Button>
          </div>
        }
      />

      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{error}</div>
      )}

      <div className="bg-white rounded-lg shadow p-4">
        <Input placeholder="Buscar por código/descrição ou itemId..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Table
        columns={balanceColumns}
        data={filteredBalances}
        keyExtractor={(b) => b.id}
        isLoading={isLoading}
        emptyMessage="Nenhum saldo encontrado"
      />

      <div className="pt-2" />
      <PageHeader title="Últimas movimentações" />
      <Table
        columns={movementColumns}
        data={lastMovements}
        keyExtractor={(m) => m.id}
        isLoading={isLoading}
        emptyMessage="Nenhuma movimentação encontrada"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={
          movementType === 'ENTRY'
            ? 'Registrar Entrada'
            : movementType === 'EXIT'
            ? 'Registrar Saída'
            : 'Registrar Ajuste'
        }
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancelar</Button>
            <Button onClick={handleSubmitMovement}>Salvar</Button>
          </>
        }
      >
        <div className="space-y-4">
          {formError && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{formError}</div>
          )}
          <Select
            label="Item"
            value={formItemId}
            onChange={(e) => setFormItemId(e.target.value)}
            options={items.map((it) => ({ value: it.id, label: `${it.code} - ${it.description}` }))}
            placeholder="Selecione um item"
            error={formErrors.itemId}
          />
          <Input
            label="Quantidade"
            type="number"
            value={formQuantity}
            onChange={(e) => setFormQuantity(Number(e.target.value))}
            error={formErrors.quantity}
            helperText={
              movementType === 'ADJUSTMENT'
                ? 'Use valores positivos ou negativos para correções.'
                : 'Somente valores positivos.'
            }
          />
          <Input
            label="Motivo"
            value={formReason}
            onChange={(e) => setFormReason(e.target.value)}
            error={formErrors.reason}
          />
          {movementType === 'EXIT' && (
            <p className="text-xs text-gray-500">
              Saídas podem estar ligadas a requisições aprovadas. Use o motivo para referência.
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
}
