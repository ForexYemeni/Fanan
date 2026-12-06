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
            className="text-xs font-bold text-[#14213D]"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'min-h-[44px] w-full rounded-xl border bg-[#F7F9FD] px-3.5 text-sm text-[#14213D] placeholder:text-[#718096]/80 transition-all focus:bg-[#FFFFFF] focus:outline-none focus:ring-2',
            error
              ? 'border-[#D84A55] focus:border-[#D84A55] focus:ring-[#D84A55]/20'
              : 'border-[#EAF1FC] hover:border-[#104A9C]/40 focus:border-[#104A9C] focus:ring-[#104A9C]/15',
            className
          )}
          {...props}
        />
        {error ? (
          <p role="alert" className="text-xs font-medium text-[#D84A55]">
            {error}
          </p>
        ) : (
          hint && <p className="text-xs text-[#718096]">{hint}</p>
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
            className="text-xs font-bold text-[#14213D]"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'min-h-[44px] w-full rounded-xl border bg-[#F7F9FD] px-3.5 text-sm text-[#14213D] transition-all focus:bg-[#FFFFFF] focus:outline-none focus:ring-2',
            error
              ? 'border-[#D84A55] focus:ring-[#D84A55]/20'
              : 'border-[#EAF1FC] hover:border-[#104A9C]/40 focus:border-[#104A9C] focus:ring-[#104A9C]/15',
            className
          )}
          {...props}
        >
          {children}
        </select>
        {error && (
          <p role="alert" className="text-xs font-medium text-[#D84A55]">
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
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold',
        meta.badgeClass,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} aria-hidden="true" />
      {meta.labelAr}
    </span>
  );
}
