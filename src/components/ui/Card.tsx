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
        'rounded-royal bg-[#191919] text-[#F7F4ED] transition-all duration-300',
        goldBorder
          ? 'border border-[#C6A15B]/40 shadow-luxury'
          : 'border border-[#F7F4ED]/10 shadow-subtle hover:border-[#C6A15B]/30',
        elevated && 'bg-[#1d1d1d]',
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
  accent?: 'gold' | 'success' | 'danger' | 'neutral';
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = 'gold',
}: StatCardProps) {
  const accentClasses = {
    gold: 'text-[#E2C98F] bg-[#C6A15B]/12 border-[#C6A15B]/30',
    success: 'text-[#238B65] bg-[#238B65]/12 border-[#238B65]/35',
    danger: 'text-[#B94747] bg-[#B94747]/12 border-[#B94747]/35',
    neutral: 'text-[#929292] bg-[#F7F4ED]/5 border-[#F7F4ED]/15',
  }[accent];

  return (
    <LuxuryCard className="p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium text-[#929292] leading-relaxed">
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
        <p className="font-display text-2xl font-bold tracking-tight text-[#F7F4ED]">
          {value}
        </p>
        {hint && <p className="mt-1 text-xs text-[#929292]">{hint}</p>}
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
        'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center'
      )}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C6A15B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-2xl font-bold text-[#F7F4ED] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm leading-relaxed text-[#929292] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
