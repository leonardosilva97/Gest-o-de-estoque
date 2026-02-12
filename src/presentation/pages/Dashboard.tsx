// Page: Dashboard
// Exibe indicadores diferentes para ADMIN e USER

import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useRequisitionStore } from '../../store/requisitionStore';
import { useStockStore } from '../../store/stockStore';
import { UserRole } from '../../domain/entities/User';

export default function Dashboard() {
  const { user } = useAuthStore();
  const { requisitions, getPendingRequisitions } = useRequisitionStore();
  const { alerts } = useStockStore();

  if (!user) return null;

  const isAdmin = user.role === UserRole.ADMIN;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Bem-vindo, {user.name} - {isAdmin ? 'Administrador' : user.unit}
        </p>
      </div>

      {/* Admin Dashboard */}
      {isAdmin && <AdminDashboard />}

      {/* User Dashboard */}
      {!isAdmin && <UserDashboard />}
    </div>
  );
}

// Dashboard do Administrador
function AdminDashboard() {
  const { requisitions } = useRequisitionStore();
  const { alerts } = useStockStore();

  const pendingCount = requisitions.filter(r => r.status === 'PENDING').length;
  const criticalStockCount = alerts.length;

  return (
    <div className="space-y-6">
      {/* Cards de Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Requisições Pendentes"
          value={pendingCount}
          icon="📋"
          color="yellow"
        />
        <StatCard
          title="Estoque Crítico"
          value={criticalStockCount}
          icon="⚠️"
          color="red"
        />
        <StatCard
          title="Requisições Aprovadas (Mês)"
          value={0}
          icon="✅"
          color="green"
        />
        <StatCard
          title="Ordens Geradas (Mês)"
          value={0}
          icon="📦"
          color="blue"
        />
      </div>

      {/* Alertas de Estoque Crítico */}
      {criticalStockCount > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-4">
            ⚠️ Itens com Estoque Crítico
          </h3>
          <div className="space-y-2">
            {alerts.slice(0, 5).map((alert) => (
              <div key={alert.itemId} className="flex justify-between text-sm">
                <span className="text-red-700">{alert.itemDescription}</span>
                <span className="text-red-900 font-medium">
                  Atual: {alert.currentQuantity} | Mínimo: {alert.minimumQuantity}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Requisições Pendentes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Requisições Pendentes de Aprovação
        </h3>
        {pendingCount === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Nenhuma requisição pendente
          </p>
        ) : (
          <div className="space-y-3">
            {requisitions
              .filter(r => r.status === 'PENDING')
              .slice(0, 5)
              .map((req) => (
                <div key={req.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium text-gray-900">{req.requestingUnit}</p>
                    <p className="text-sm text-gray-600">{req.category}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(req.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Dashboard do Usuário
function UserDashboard() {
  const { user } = useAuthStore();
  const { requisitions } = useRequisitionStore();

  const myRequisitions = requisitions.filter(r => r.requestingUserId === user?.id);
  const pendingCount = myRequisitions.filter(r => r.status === 'PENDING').length;
  const approvedCount = myRequisitions.filter(r => r.status === 'APPROVED').length;

  return (
    <div className="space-y-6">
      {/* Cards de Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Minhas Requisições"
          value={myRequisitions.length}
          icon="📋"
          color="blue"
        />
        <StatCard
          title="Pendentes"
          value={pendingCount}
          icon="⏳"
          color="yellow"
        />
        <StatCard
          title="Aprovadas"
          value={approvedCount}
          icon="✅"
          color="green"
        />
      </div>

      {/* Minhas Requisições Recentes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Minhas Requisições Recentes
        </h3>
        {myRequisitions.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Você ainda não criou nenhuma requisição
          </p>
        ) : (
          <div className="space-y-3">
            {myRequisitions.slice(0, 5).map((req) => (
              <div key={req.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-gray-900">{req.category}</p>
                  <p className="text-sm text-gray-600">{req.items.length} itens</p>
                </div>
                <StatusBadge status={req.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Componente de Card de Estatística
function StatCard({ title, value, icon, color }: any) {
  const colors = {
    blue: 'from-blue-50 to-blue-100 border-blue-200 text-blue-900',
    green: 'from-green-50 to-green-100 border-green-200 text-green-900',
    yellow: 'from-yellow-50 to-yellow-100 border-yellow-200 text-yellow-900',
    red: 'from-red-50 to-red-100 border-red-200 text-red-900',
  };

  return (
    <div className={`bg-gradient-to-br ${colors[color]} border rounded-lg p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-80">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

// Componente de Badge de Status
function StatusBadge({ status }: { status: string }) {
  const styles = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    APPROVED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    COMPLETED: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    PENDING: 'Pendente',
    APPROVED: 'Aprovada',
    REJECTED: 'Reprovada',
    IN_PROGRESS: 'Em Andamento',
    COMPLETED: 'Concluída',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
      {labels[status as keyof typeof labels]}
    </span>
  );
}

