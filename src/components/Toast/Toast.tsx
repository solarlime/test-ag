import * as Toast from '@radix-ui/react-toast';
import { observer } from 'mobx-react-lite';
import type { FC, ReactNode } from 'react';

import styles from './Toast.module.css';

import CloseIcon from '../../assets/icons/generic/close.svg?react';
import { toastStore } from '../../stores/ToastStore';

export interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'error';
}

interface ToastComponentProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

export const ToastComponent: FC<ToastComponentProps> = observer(
  ({ toast, onClose }) => {
    return (
      <Toast.Root
        className={`${styles.toast} ${styles[toast.type]}`}
        open={true}
        onOpenChange={(open) => !open && onClose(toast.id)}
      >
        <Toast.Title className={styles.toastTitle}>{toast.message}</Toast.Title>
        <Toast.Action className={styles.toastClose} asChild altText="Закрыть">
          <button onClick={() => onClose(toast.id)}>
            <CloseIcon />
          </button>
        </Toast.Action>
      </Toast.Root>
    );
  },
);

interface ToastProviderProps {
  children: ReactNode;
  toasts: ToastData[];
}

export const ToastProvider: FC<ToastProviderProps> = observer(
  ({ children, toasts }) => {
    return (
      <Toast.Provider swipeDirection="right">
        {children}
        <Toast.Viewport className={styles.toastViewport}>
          {toasts.map((toast) => (
            <ToastComponent
              key={toast.id}
              toast={toast}
              onClose={() => toastStore.removeToast(toast.id)}
            />
          ))}
        </Toast.Viewport>
      </Toast.Provider>
    );
  },
);
