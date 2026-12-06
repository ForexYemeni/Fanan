import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant =
  | 'gold'
  | 'navy'
  | 'outline-gold'
  | 'outline-navy'
  | 'surface'
  | 'ghost'
  | 'success'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface LuxuryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  pill?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: 'bg-gold-cta text-[#08265C] font-bold shadow-goldCta hover:brightness-[1.03] active:scale-[0.99] border border-[#F0D99E]',
  navy: 'bg-navy-cta text-[#FFFFFF] font-semibold shadow-navyCta hover:brightness-110 active:scale-[0.99] border border-[#104A9C]',
  'outline-gold':
    'bg-[#FFFFFF] text-[#08265C] border border-[#D5AD59] hover:bg-[#F0D99E]/20 active:scale-[0.99] font-semibold',
  'outline-navy':
    'bg-[#FFFFFF] text-[#08265C] border border-[#104A9C]/35 hover:border-[#08265C] hover:bg-[#EAF1FC]/60 active:scale-[0.99] font-semibold',
  surface:
    'bg-[#F7F9FD] text-[#14213D] border border-[#EAF1FC] hover:border-[#104A9C]/40 hover:bg-[#EAF1FC]/50 font-medium',
  ghost:
    'bg-transparent text-[#08265C] hover:bg-[#EAF1FC]/60 border border-transparent font-medium',
  success:
    'bg-[#168B68] text-[#FFFFFF] border border-[#168B68] hover:brightness-105 font-semibold',
  danger:
    'bg-[#D84A55] text-[#FFFFFF] border border-[#D84A55] hover:brightness-105 font-semibold',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 text-xs gap-1.5',
  md: 'min-h-[44px] px-5 text-sm gap-2',
  lg: 'min-h-[50px] px-7 text-base gap-2.5',
};

export const LuxuryButton = React.forwardRef<HTMLButtonElement, LuxuryButtonProps>(
  (
    {
      className,
      variant = 'navy',
      size = 'md',
      isLoading = false,
      pill = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#104A9C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] disabled:opacity-50 disabled:cursor-not-allowed',
          pill ? 'rounded-full' : 'rounded-xl',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

LuxuryButton.displayName = 'LuxuryButton';
