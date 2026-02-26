import { makeAutoObservable } from 'mobx';

export interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'error';
}

export class ToastStore {
  toasts: ToastData[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  addToast(message: string, type: 'success' | 'error'): void {
    const id = Date.now().toString();
    const toast: ToastData = { id, message, type };
    this.toasts.push(toast);

    // Автоматически закрываем успешные уведомления через 3 секунды
    if (type === 'success') {
      setTimeout(() => {
        this.removeToast(id);
      }, 3000);
    }
  }

  removeToast(id: string): void {
    this.toasts = this.toasts.filter((toast) => toast.id !== id);
  }

  clearAll(): void {
    this.toasts = [];
  }
}

export const toastStore = new ToastStore();
