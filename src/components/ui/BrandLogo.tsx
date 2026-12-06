import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  href?: string;
}

export function BrandLogo({ className, compact = false, href = '/' }: BrandLogoProps) {
  const content = (
    <span className={cn('inline-flex items-center gap-3 select-none group', className)}>
      <span
        aria-hidden="true"
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B]/45 bg-gradient-to-br from-[#191919] via-[#101010] to-[#231d12] shadow-goldGlow transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
        >
          {/* إطار هندسي ملكي مستوحى من الزخرفة العربية والمشربية */}
          <path
            d="M24 4L38.14 9.86L44 24L38.14 38.14L24 44L9.86 38.14L4 24L9.86 9.86L24 4Z"
            stroke="#C6A15B"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          {/* قوس العود والمقام الفني */}
          <path
            d="M24 11V22M24 22C18.8 22 15 25.8 15 30.5C15 34.9 18.8 38 24 38C29.2 38 33 34.9 33 30.5C33 25.8 29.2 22 24 22Z"
            stroke="#E2C98F"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="24" cy="30.5" r="3.2" stroke="#C6A15B" strokeWidth="1.4" />
          <path
            d="M21 13.5H27"
            stroke="#C6A15B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="flex items-baseline gap-2 font-display text-lg font-bold tracking-wide text-[#F7F4ED]">
            <span>فنّان</span>
            <span className="h-3.5 w-px bg-[#C6A15B]/50" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-[0.22em] text-[#C6A15B]">
              FANAN
            </span>
          </span>
          <span className="text-[11px] font-normal text-[#929292]">
            منصة الحجوزات الفنية الملكية
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-xl">
      {content}
    </Link>
  );
}
