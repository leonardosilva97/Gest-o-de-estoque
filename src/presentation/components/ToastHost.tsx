// Component: ToastHost
// Exibe notificacoes no canto superior direito

import React from 'react';
import { useToastStore, type Toast } from '../../store/toastStore';

const typeStyles: Record<string, string> = {
  success: 'border-green-200 bg-green-50 text-green-900',
  error: 'border-red-200 bg-red-50 text-red-900',
  info: 'border-blue-200 bg-blue-50 text-blue-900',
  warning: 'border-yellow-200 bg-yellow-50 text-yellow-900',
};

const dotStyles: Record<string, string> = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
  warning: 'bg-yellow-500',
};

export default function ToastHost() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed top-4 right-4 z-[60] flex flex-col gap-3">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const styles = typeStyles[toast.type] || typeStyles.info;
  const dot = dotStyles[toast.type] || dotStyles.info;

  return (
    <div className={`min-w-[280px] max-w-[360px] rounded-lg border px-4 py-3 shadow-lg ${styles}`}>
      <div className="flex items-start gap-3">
        <span className={`mt-1 h-2.5 w-2.5 rounded-full ${dot}`} />
        <div className="flex-1">
          {toast.title && <p className="text-sm font-semibold">{toast.title}</p>}
          <p className="text-sm">{toast.message}</p>
        </div>
        <button
          className="text-sm text-gray-500 hover:text-gray-700"
          onClick={onClose}
          aria-label="Fechar"
        >
          ×
        </button>
      </div>
    </div>
  );
}
