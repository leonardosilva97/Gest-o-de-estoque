// Page: Ordens de Fornecimento (ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Table, { type Column } from '../../components/Table';
import Input from '../../components/Input';
import Button from '../../components/Button';

import { useSupplyOrderStore } from '../../../store/supplyOrderStore';
import type { SupplyOrder } from '../../../domain/entities/SupplyOrder';
import { supplyOrderGateway } from '../../../gateways/SupplyOrderGateway';
import { SupplyOrderAdapter } from '../../../adapters/SupplyOrderAdapter';
import { formatCurrency, formatDateTime } from '../../../utils/formatters';

export default function SupplyOrdersPage() {
  const { supplyOrders, setSupplyOrders, setLoading, isLoading } = useSupplyOrderStore();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await supplyOrderGateway.getAll();
      setSupplyOrders(SupplyOrderAdapter.toDomainList(resp.data || []));
    } catch (e: any) {
      console.error('Erro ao carregar ordens de fornecimento:', e);
      setError(e?.message || 'Erro ao carregar ordens de fornecimento');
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
    if (!s) return supplyOrders;
    return supplyOrders.filter((o) =>
      o.id.toLowerCase().includes(s) ||
      o.supplierName.toLowerCase().includes(s) ||
      o.requestingUnit.toLowerCase().includes(s)
    );
  }, [supplyOrders, search]);

  const columns: Column<SupplyOrder>[] = [
    { key: 'id', header: 'ID' },
    { key: 'supplierName', header: 'Fornecedor' },
    { key: 'requestingUnit', header: 'Unidade' },
    { key: 'items', header: 'Itens', render: (o) => o.items.length },
    { key: 'totalValue', header: 'Total', render: (o) => formatCurrency(o.totalValue) },
    { key: 'generatedAt', header: 'Gerada em', render: (o) => formatDateTime(o.generatedAt) },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ordens de Fornecimento"
        description="Documentos gerados após aprovação"
        actions={<Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>}
      />

      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">
          {error}
          <div className="mt-2 text-xs text-gray-600">
            Se você estiver usando <strong>json-server</strong>, o endpoint correto é <code>/supplyOrders</code>.
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-4">
        <Input placeholder="Buscar por ID, fornecedor ou unidade..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Table
        columns={columns}
        data={filtered}
        keyExtractor={(o) => o.id}
        isLoading={isLoading}
        emptyMessage="Nenhuma ordem encontrada"
      />
    </div>
  );
}
