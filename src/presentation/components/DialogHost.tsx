// Component: DialogHost
// Exibe confirmacoes e prompts globais

import React, { useEffect, useMemo, useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import Input from './Input';
import { useDialogStore } from '../../store/dialogStore';

export default function DialogHost() {
  const { dialog, close } = useDialogStore();
  const [value, setValue] = useState('');

  useEffect(() => {
    if (dialog?.type === 'prompt') {
      setValue(dialog.defaultValue || '');
    } else {
      setValue('');
    }
  }, [dialog]);

  const isOpen = !!dialog;
  const title = dialog?.title || '';
  const message = dialog?.message;
  const confirmText = dialog?.confirmText || 'Confirmar';
  const cancelText = dialog?.cancelText || 'Cancelar';

  const onConfirm = () => {
    if (!dialog) return;
    if (dialog.type === 'confirm') {
      dialog.resolve(true);
    } else {
      dialog.resolve(value.trim() ? value : null);
    }
    close();
  };

  const onCancel = () => {
    if (!dialog) return;
    if (dialog.type === 'confirm') {
      dialog.resolve(false);
    } else {
      dialog.resolve(null);
    }
    close();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={title}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onCancel}>{cancelText}</Button>
          <Button onClick={onConfirm}>{confirmText}</Button>
        </>
      }
    >
      {message && <p className="text-sm text-gray-700 mb-3">{message}</p>}
      {dialog?.type === 'prompt' && (
        <Input
          label={dialog.label || 'Motivo'}
          placeholder={dialog.placeholder || ''}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="Mínimo de 10 caracteres."
        />
      )}
    </Modal>
  );
}
