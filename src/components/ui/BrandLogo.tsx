import React from 'react';
import Link from 'next/link';
import { BRAND } from '@/lib/constants/design-tokens';
import { cn } from '@/lib/utils/cn';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  href?: string;
  variant?: 'light' | 'onDark';
}

export function BrandLogo({
  className,
  compact = false,
  href = '/',
  variant = 'light',
}: BrandLogoProps) {
  const isDark = variant === 'onDark';

  const content = (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 sm:gap-2.5 select-none group',
        className
      )}
    >
      {/* رمز المفتاح الموسيقي الأزرق الملكي والذهبي المطابق للصورة المرجعية */}
      <span
        aria-hidden="true"
        className="relative flex h-10 w-8 sm:h-11 sm:w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105"
      >
        <svg
          viewBox="0 0 44 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-8 sm:h-11 sm:w-9"
        >
          {/* قوسان ذهبيان انسيابيان */}
          <path
            d="M8 33C5 26 8.5 18 16.5 15C25 11.8 35 16.5 36 26C36.8 33.8 30.8 40 22.5 40.5"
            stroke="#D5AD59"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M12 38.5C19.5 43.2 31 41.2 37 32.8"
            stroke="#F0D99E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* مفتاح صول الموسيقي */}
          <path
            d="M23.5 6.5C20 9 18.5 13.5 19.8 18L24.8 43.5C25.4 46.8 23.4 49.5 20.2 49.5C17.5 49.5 15.8 47.8 16.2 45.6C16.6 43.8 18.4 43 19.8 44"
            stroke={isDark ? '#FFFFFF' : '#08265C'}
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.8 18C25.5 13.8 29.2 9.8 27.5 6.4C26.2 4.1 23.8 4.8 23.5 6.5"
            stroke={isDark ? '#F0D99E' : '#104A9C'}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M21.5 23.5C15.2 24.5 12.2 29.2 13.6 34.2C15 39 20.8 40.8 25.8 38.6C30.2 36.6 31.6 31.4 28.8 27.6C26.5 24.5 22.2 24.6 19.8 27.8C18.2 29.8 18.6 32.8 20.8 34.2"
            stroke={isDark ? '#FFFFFF' : '#08265C'}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M34.5 10L35.6 12.4L38 13.5L35.6 14.6L34.5 17L33.4 14.6L31 13.5L33.4 12.4L34.5 10Z"
            fill="#D5AD59"
          />
        </svg>
      </span>

      {!compact && (
        <>
          <span
            className="h-7 w-[1.5px] shrink-0 bg-gradient-to-b from-transparent via-[#D5AD59] to-transparent"
            aria-hidden="true"
          />
          <span className="flex flex-col items-start leading-none">
            <span className="flex items-baseline gap-1.5">
              <span
                dir="ltr"
                className={cn(
                  'font-display text-[17px] sm:text-[22px] font-extrabold tracking-[0.08em]',
                  isDark ? 'text-[#FFFFFF]' : 'text-[#08265C]'
                )}
              >
                {BRAND.nameEn}
              </span>
              <span
                className={cn(
                  'hidden min-[380px]:inline font-display text-xs sm:text-sm font-bold',
                  isDark ? 'text-[#F0D99E]' : 'text-[#104A9C]'
                )}
              >
                {BRAND.nameAr}
              </span>
            </span>
            <span
              className={cn(
                'mt-1 whitespace-nowrap text-[9.5px] sm:text-[11px] font-bold tracking-tight',
                isDark ? 'text-[#EAF1FC]/85' : 'text-[#14213D]'
              )}
            >
              {BRAND.subtitleAr}
            </span>
          </span>
        </>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#104A9C]"
    >
      {content}
    </Link>
  );
}
