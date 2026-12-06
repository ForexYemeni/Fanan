import React from 'react';
import { cn } from '@/lib/utils/cn';

interface LuxuryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  goldBorder?: boolean;
}

export function LuxuryCard({
  className,
  elevated = false,
  goldBorder = false,
  children,
  ...props
}: LuxuryCardProps) {
  return (
    <div
      className={cn(
        'rounded-royal bg-[#FFFFFF] text-[#14213D] transition-all duration-300',
        goldBorder
          ? 'border border-[#D5AD59]/55 shadow-cardHover ring-1 ring-[#F0D99E]/35'
          : 'border border-[#EAF1FC] shadow-card hover:border-[#104A9C]/25 hover:shadow-cardHover',
        elevated && 'shadow-cardHover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon?: React.ReactNode;
  accent?: 'navy' | 'gold' | 'success' | 'danger' | 'neutral';
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = 'navy',
}: StatCardProps) {
  const accentClasses = {
    navy: 'text-[#08265C] bg-[#EAF1FC] border-[#104A9C]/15',
    gold: 'text-[#08265C] bg-[#F0D99E]/35 border-[#D5AD59]/45',
    success: 'text-[#168B68] bg-[#168B68]/10 border-[#168B68]/25',
    danger: 'text-[#D84A55] bg-[#D84A55]/10 border-[#D84A55]/25',
    neutral: 'text-[#718096] bg-[#F7F9FD] border-[#EAF1FC]',
  }[accent];

  return (
    <LuxuryCard className="p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold text-[#718096] leading-relaxed">
          {label}
        </span>
        {icon && (
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
              accentClasses
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <div>
        <p className="font-display text-2xl font-extrabold tracking-tight text-[#08265C]">
          {value}
        </p>
        {hint && <p className="mt-1 text-xs text-[#718096]">{hint}</p>}
      </div>
    </LuxuryCard>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  align?: 'start' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'start',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3.5 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center'
      )}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D5AD59]/40 bg-[#FFFFFF] px-3 py-1 text-xs font-bold tracking-wide text-[#08265C] shadow-sm">
            <span
              className="h-2 w-2 rotate-45 bg-[#D5AD59]"
              aria-hidden="true"
            />
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-2xl font-extrabold text-[#08265C] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm leading-relaxed text-[#718096] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
