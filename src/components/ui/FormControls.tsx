import React from 'react';
import { CALENDAR_STATUS_META, type CalendarStatus } from '@/lib/constants/design-tokens';
import { cn } from '@/lib/utils/cn';

export interface LuxuryInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const LuxuryInput = React.forwardRef<HTMLInputElement, LuxuryInputProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const reactId = React.useId();
    const inputId = id ?? reactId;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium text-[#F7F4ED]/90"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-11 w-full rounded-xl border bg-[#101010] px-3.5 text-sm text-[#F7F4ED] placeholder:text-[#929292]/75 transition-colors focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/70',
            error
              ? 'border-[#B94747] focus:border-[#B94747]'
              : 'border-[#F7F4ED]/12 hover:border-[#C6A15B]/40 focus:border-[#C6A15B]',
            className
          )}
          {...props}
        />
        {error ? (
          <p role="alert" className="text-xs text-[#B94747]">
            {error}
          </p>
        ) : (
          hint && <p className="text-xs text-[#929292]">{hint}</p>
        )}
      </div>
    );
  }
);
LuxuryInput.displayName = 'LuxuryInput';

export interface LuxurySelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const LuxurySelect = React.forwardRef<HTMLSelectElement, LuxurySelectProps>(
  ({ label, error, id, className, children, ...props }, ref) => {
    const reactId = React.useId();
    const selectId = id ?? reactId;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-xs font-medium text-[#F7F4ED]/90"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'h-11 w-full rounded-xl border bg-[#101010] px-3.5 text-sm text-[#F7F4ED] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/70',
            error
              ? 'border-[#B94747]'
              : 'border-[#F7F4ED]/12 hover:border-[#C6A15B]/40 focus:border-[#C6A15B]',
            className
          )}
          {...props}
        >
          {children}
        </select>
        {error && (
          <p role="alert" className="text-xs text-[#B94747]">
            {error}
          </p>
        )}
      </div>
    );
  }
);
LuxurySelect.displayName = 'LuxurySelect';

export function StatusPill({
  status,
  className,
}: {
  status: CalendarStatus;
  className?: string;
}) {
  const meta = CALENDAR_STATUS_META[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        meta.badgeClass,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} aria-hidden="true" />
      {meta.labelAr}
    </span>
  );
}
