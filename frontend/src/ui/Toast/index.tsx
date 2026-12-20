import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { ToastContext } from './toast-context';
import type { ToastData, ToastVariant } from './toast-context';

export type { ToastData, ToastVariant } from './toast-context';

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const timers = useRef<Map<number, number>>(new Map());
  const nextId = useRef(0);

  const removeToast = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message: string, variant: ToastVariant = 'info') => {
    const normalizedMessage = message.trim();
    if (!normalizedMessage) return;

    const id = ++nextId.current;
    setToasts((current) => [...current, { id, message: normalizedMessage, variant }]);
    const timer = window.setTimeout(() => removeToast(id), 4000);
    timers.current.set(id, timer);
  }, [removeToast]);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => window.clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="ui-toast-container" aria-label="Уведомления">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

interface ToastProps {
  toast: ToastData;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  const isError = toast.variant === 'error';

  return (
    <div
      className={`ui-toast ui-toast--${toast.variant}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
    >
      <span>{toast.message}</span>
      <button
        type="button"
        className="ui-toast__close"
        onClick={onClose}
        aria-label="Закрыть уведомление"
      >
        ×
      </button>
    </div>
  );
}
