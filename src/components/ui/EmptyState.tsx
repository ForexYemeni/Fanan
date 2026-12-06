import React from 'react';
import { cn } from '@/lib/utils/cn';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function LuxuryEmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-royal border border-dashed border-[#C6A15B]/30 bg-[#191919]/75 px-6 py-12 text-center',
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C6A15B]/35 bg-[#101010] text-[#C6A15B]">
          {icon}
        </div>
      )}
      <h3 className="font-display text-lg font-bold text-[#F7F4ED]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#929292]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function LuxurySkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-xl bg-gradient-to-r from-[#191919] via-[#24211a] to-[#191919]',
        className
      )}
    />
  );
}
