import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant =
  | 'gold'
  | 'outline-gold'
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
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: 'bg-gradient-to-r from-[#C6A15B] via-[#E2C98F] to-[#C6A15B] text-[#101010] font-semibold shadow-goldGlow hover:brightness-105 active:scale-[0.99] border border-[#E2C98F]/60',
  'outline-gold':
    'bg-transparent text-[#E2C98F] border border-[#C6A15B]/60 hover:bg-[#C6A15B]/12 hover:border-[#E2C98F] active:scale-[0.99]',
  surface:
    'bg-[#191919] text-[#F7F4ED] border border-[#F7F4ED]/12 hover:border-[#C6A15B]/45 hover:bg-[#212121]',
  ghost:
    'bg-transparent text-[#F7F4ED]/85 hover:text-[#E2C98F] hover:bg-[#191919]/80 border border-transparent',
  success:
    'bg-[#238B65] text-[#F7F4ED] border border-[#238B65] hover:brightness-110 font-medium',
  danger:
    'bg-[#B94747] text-[#F7F4ED] border border-[#B94747] hover:brightness-110 font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-13 py-3.5 px-7 text-base rounded-xl gap-2.5',
};

export const LuxuryButton = React.forwardRef<HTMLButtonElement, LuxuryButtonProps>(
  (
    {
      className,
      variant = 'gold',
      size = 'md',
      isLoading = false,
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
          'inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] disabled:opacity-50 disabled:cursor-not-allowed',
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
