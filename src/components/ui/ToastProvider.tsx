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
        className="pointer-events-none fixed bottom-4 inset-x-4 sm:inset-x-auto sm:start-5 z-50 flex w-auto sm:w-full max-w-sm flex-col gap-2.5"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            role="status"
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-xl border bg-[#FFFFFF] p-4 text-[#14213D] shadow-cardHover transition-all',
              item.tone === 'success' && 'border-[#168B68]/45 border-s-4 border-s-[#168B68]',
              item.tone === 'error' && 'border-[#D84A55]/45 border-s-4 border-s-[#D84A55]',
              item.tone === 'info' && 'border-[#104A9C]/35 border-s-4 border-s-[#08265C]'
            )}
          >
            {item.tone === 'success' && (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#168B68]" />
            )}
            {item.tone === 'error' && (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D84A55]" />
            )}
            {item.tone === 'info' && (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#104A9C]" />
            )}
            <div className="flex-1 text-xs leading-relaxed">
              <p className="font-bold text-sm text-[#08265C]">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 text-[#718096]">{item.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="إغلاق التنبيه"
              className="text-[#718096] hover:text-[#08265C]"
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
