// Component: AlertCard
// Card component for displaying alerts (e.g., critical stock levels)

import React from 'react';

interface AlertCardProps {
  title: string;
  variant?: 'info' | 'warning' | 'error' | 'success';
  children: React.ReactNode;
}

export default function AlertCard({ title, variant = 'info', children }: AlertCardProps) {
  const variants = {
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      title: 'text-blue-900',
      icon: '💡',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      title: 'text-yellow-900',
      icon: '⚠️',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      title: 'text-red-900',
      icon: '🚨',
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      title: 'text-green-900',
      icon: '✅',
    },
  };

  const style = variants[variant];

  return (
    <div className={`${style.bg} border ${style.border} rounded-lg p-6`}>
      <h3 className={`text-lg font-semibold ${style.title} mb-4 flex items-center gap-2`}>
        <span>{style.icon}</span>
        {title}
      </h3>
      <div>{children}</div>
    </div>
  );
}
