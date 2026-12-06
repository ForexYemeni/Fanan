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
        'flex flex-col items-center justify-center rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] px-5 py-12 text-center shadow-card sm:px-8',
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D5AD59]/40 bg-[#EAF1FC]/70 text-[#08265C]">
          {icon}
        </div>
      )}
      <h3 className="font-display text-lg font-extrabold text-[#08265C]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#718096]">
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
        'animate-pulse rounded-xl bg-gradient-to-r from-[#EAF1FC] via-[#F7F9FD] to-[#EAF1FC]',
        className
      )}
    />
  );
}
