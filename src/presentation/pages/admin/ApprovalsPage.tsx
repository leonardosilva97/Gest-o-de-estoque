// Page: Aprovações (ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Table, { type Column } from '../../components/Table';
import Input from '../../components/Input';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';

import { useRequisitionStore } from '../../../store/requisitionStore';
import { useAuthStore } from '../../../store/authStore';
import { type Requisition, RequisitionStatus } from '../../../domain/entities/Requisition';
import { requisitionGateway } from '../../../gateways/RequisitionGateway';
import { RequisitionAdapter } from '../../../adapters/RequisitionAdapter';
import { formatDateTime } from '../../../utils/formatters';
import { approveRequisitionUseCase } from '../../../usecases/requisition/ApproveRequisitionUseCase';
import { rejectRequisitionUseCase } from '../../../usecases/requisition/RejectRequisitionUseCase';
import { useToastStore } from '../../../store/toastStore';
import { useDialogStore } from '../../../store/dialogStore';

export default function ApprovalsPage() {
  const { user } = useAuthStore();
  const { requisitions, setRequisitions, setLoading, isLoading } = useRequisitionStore();
  const { addToast } = useToastStore();
  const { prompt } = useDialogStore();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await requisitionGateway.getAll();
      setRequisitions(RequisitionAdapter.toDomainList(resp.data || []));
    } catch (e: any) {
      console.error('Erro ao carregar aprovações:', e);
      setError(e?.message || 'Erro ao carregar aprovações');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pending = useMemo(() => {
    const s = search.trim().toLowerCase();
    return requisitions
      .filter((r) => r.status === RequisitionStatus.PENDING)
      .filter((r) => !s || r.requestingUnit.toLowerCase().includes(s) || r.id.toLowerCase().includes(s));
  }, [requisitions, search]);

  const columns: Column<Requisition>[] = [
    { key: 'id', header: 'ID' },
    { key: 'requestingUnit', header: 'Unidade' },
    { key: 'category', header: 'Categoria' },
    { key: 'items', header: 'Itens', render: (r) => r.items.length },
    { key: 'createdAt', header: 'Criada em', render: (r) => formatDateTime(r.createdAt) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} size="sm" /> },
    {
      key: 'actions',
      header: 'Ações',
      render: (r) => (
        <div className="flex gap-2">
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
        </div>
      ),
    },
  ];

  const handleApprove = async (req: Requisition) => {
    try {
      const result = await approveRequisitionUseCase.execute({
        requisitionId: req.id,
        reviewedBy: user?.id,
        reviewedByName: user?.name,
      });
      if (!result.success || !result.requisition) {
        addToast({ type: 'error', message: result.error || 'Erro ao aprovar requisição' });
        return;
      }
      setRequisitions(requisitions.map((r) => (r.id === req.id ? result.requisition! : r)));
      addToast({ type: 'success', message: 'Requisição aprovada' });
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao aprovar requisição' });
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
        addToast({ type: 'error', message: result.error || 'Erro ao reprovar requisição' });
        return;
      }
      setRequisitions(requisitions.map((r) => (r.id === req.id ? result.requisition! : r)));
      addToast({ type: 'success', message: 'Requisição reprovada' });
    } catch (e: any) {
      addToast({ type: 'error', message: e?.message || 'Erro ao reprovar requisição' });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Aprovações"
        description="Lista de requisições pendentes para aprovação"
        actions={<Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>}
      />

      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">{error}</div>
      )}

      <div className="bg-white rounded-lg shadow p-4">
        <Input placeholder="Buscar por ID ou unidade..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Table
        columns={columns}
        data={pending}
        keyExtractor={(r) => r.id}
        isLoading={isLoading}
        emptyMessage="Nenhuma requisição pendente"
      />
    </div>
  );
}
