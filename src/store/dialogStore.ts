// Store: Dialogs (confirm/prompt)

import { create } from 'zustand';

export type DialogType = 'confirm' | 'prompt';

interface BaseDialog {
  type: DialogType;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
}

interface ConfirmDialog extends BaseDialog {
  type: 'confirm';
  resolve: (value: boolean) => void;
}

interface PromptDialog extends BaseDialog {
  type: 'prompt';
  placeholder?: string;
  label?: string;
  defaultValue?: string;
  resolve: (value: string | null) => void;
}

type Dialog = ConfirmDialog | PromptDialog;

interface DialogState {
  dialog: Dialog | null;
  confirm: (options: Omit<ConfirmDialog, 'type' | 'resolve'>) => Promise<boolean>;
  prompt: (options: Omit<PromptDialog, 'type' | 'resolve'>) => Promise<string | null>;
  close: () => void;
}

export const useDialogStore = create<DialogState>((set, get) => ({
  dialog: null,
  confirm: (options) =>
    new Promise<boolean>((resolve) => {
      set({
        dialog: {
          type: 'confirm',
          title: options.title,
          message: options.message,
          confirmText: options.confirmText,
          cancelText: options.cancelText,
          resolve,
        },
      });
    }),
  prompt: (options) =>
    new Promise<string | null>((resolve) => {
      set({
        dialog: {
          type: 'prompt',
          title: options.title,
          message: options.message,
          confirmText: options.confirmText,
          cancelText: options.cancelText,
          placeholder: options.placeholder,
          label: options.label,
          defaultValue: options.defaultValue,
          resolve,
        },
      });
    }),
  close: () => set({ dialog: null }),
}));
