// Page: Relatórios (ADMIN)

import React, { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Table, { type Column } from '../../components/Table';
import Button from '../../components/Button';
import { stockGateway } from '../../../gateways/StockGateway';
import { itemGateway } from '../../../gateways/ItemGateway';
import { StockAdapter } from '../../../adapters/StockAdapter';
import { ItemAdapter } from '../../../adapters/ItemAdapter';
import type { StockAlert } from '../../../domain/entities/Stock';
import type { Item } from '../../../domain/entities/Item';

export default function ReportsPage() {
  const [alerts, setAlerts] = useState<StockAlert[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [alertsResp, itemsResp] = await Promise.all([
        stockGateway.getCriticalStock(),
        itemGateway.getAll(),
      ]);
      setAlerts(StockAdapter.alertToDomainList(alertsResp.data || []));
      setItems(ItemAdapter.toDomainList(itemsResp.data || []));
    } catch (e: any) {
      setError(e?.message || 'Erro ao carregar relatório');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const itemById = useMemo(() => new Map(items.map((it) => [it.id, it])), [items]);

  const columns: Column<StockAlert>[] = [
    {
      key: 'itemId',
      header: 'Item',
      render: (a) => {
        const it = itemById.get(a.itemId);
        return it ? `${it.code} - ${it.description}` : a.itemDescription;
      },
    },
    { key: 'currentQuantity', header: 'Saldo Atual' },
    { key: 'minimumQuantity', header: 'Mínimo' },
    { key: 'difference', header: 'Diferença' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Relatórios"
        description="Relatório de estoque crítico"
        actions={<Button variant="secondary" onClick={load} isLoading={isLoading}>Recarregar</Button>}
      />

      <div className="bg-white rounded-lg shadow p-6">
        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3 mb-4">{error}</div>
        )}
        <Table
          columns={columns}
          data={alerts}
          keyExtractor={(a) => a.itemId}
          isLoading={isLoading}
          emptyMessage="Nenhum item em estoque crítico"
        />
      </div>
    </div>
  );
}
