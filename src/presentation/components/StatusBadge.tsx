// Component: StatusBadge
// Displays colorful status badges for different entity states

import React from 'react';
import { RequisitionStatus } from '../../domain/entities/Requisition';
import { UserStatus } from '../../domain/entities/User';
import { ItemStatus } from '../../domain/entities/Item';
import { SupplierStatus } from '../../domain/entities/Supplier';

type StatusType = 
  | RequisitionStatus 
  | UserStatus 
  | ItemStatus 
  | SupplierStatus
  | string;

interface StatusBadgeProps {
  status: StatusType;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    // Requisition statuses
    PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    APPROVED: 'bg-green-100 text-green-800 border-green-300',
    REJECTED: 'bg-red-100 text-red-800 border-red-300',
    IN_PROGRESS: 'bg-blue-100 text-blue-800 border-blue-300',
    COMPLETED: 'bg-gray-100 text-gray-800 border-gray-300',
    
    // User/Item/Supplier statuses
    ACTIVE: 'bg-green-100 text-green-800 border-green-300',
    INACTIVE: 'bg-gray-100 text-gray-600 border-gray-300',
  };

  const labels: Record<string, string> = {
    // Requisition
    PENDING: 'Pendente',
    APPROVED: 'Aprovada',
    REJECTED: 'Reprovada',
    IN_PROGRESS: 'Em Andamento',
    COMPLETED: 'Concluída',
    
    // General statuses
    ACTIVE: 'Ativo',
    INACTIVE: 'Inativo',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <span 
      className={`
        inline-flex items-center rounded-full font-medium border
        ${styles[status] || 'bg-gray-100 text-gray-800 border-gray-300'}
        ${sizeClasses[size]}
      `}
    >
      {labels[status] || status}
    </span>
  );
}
