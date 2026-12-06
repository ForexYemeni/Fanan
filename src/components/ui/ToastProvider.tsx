'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ToastTone = 'success' | 'error' | 'info';

interface ToastMessage {
  id: string;
  tone: ToastTone;
  title: string;
  description?: string;
}

interface ToastContextValue {
  notify: (toast: Omit<ToastMessage, 'id'>) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      setTimeout(() => {
        dismiss(id);
      }, 4500);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ notify, dismiss }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 start-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            role="status"
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-xl border bg-[#191919] p-4 text-[#F7F4ED] shadow-luxury transition-all',
              item.tone === 'success' && 'border-[#238B65]/70',
              item.tone === 'error' && 'border-[#B94747]/75',
              item.tone === 'info' && 'border-[#C6A15B]/55'
            )}
          >
            {item.tone === 'success' && (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#238B65]" />
            )}
            {item.tone === 'error' && (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B94747]" />
            )}
            {item.tone === 'info' && (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
            )}
            <div className="flex-1 text-xs leading-relaxed">
              <p className="font-semibold text-sm text-[#F7F4ED]">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 text-[#929292]">{item.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="إغلاق التنبيه"
              className="text-[#929292] hover:text-[#F7F4ED]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      notify: () => {},
      dismiss: () => {},
    };
  }
  return ctx;
}
