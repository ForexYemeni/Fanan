'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface LuxuryModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function LuxuryModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-lg',
}: LuxuryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
    >
      <div
        className="fixed inset-0 bg-[#061B42]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          'relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] text-[#14213D] shadow-modal',
          maxWidthClass
        )}
      >
        {/* شريط تمييز ملكي أزرق وذهبي أعلى النافذة */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#08265C] via-[#D5AD59] to-[#104A9C]" />
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#EAF1FC] pb-4">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#08265C]">
                {title}
              </h3>
              {subtitle && (
                <p className="mt-1 text-xs text-[#718096]">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] text-[#718096] transition hover:border-[#08265C]/30 hover:text-[#08265C]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
