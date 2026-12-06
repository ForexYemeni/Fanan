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
        'inline-flex items-center gap-2.5 sm:gap-3 select-none group',
        className
      )}
    >
      {/* رمز المفتاح الموسيقي الملكي الأزرق والذهبي كما في المرجع البصري */}
      <span
        aria-hidden="true"
        className={cn(
          'relative flex h-11 w-10 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105'
        )}
      >
        <svg
          viewBox="0 0 48 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-11 w-10"
        >
          {/* هالة قوسية ذهبية رفيعة تحيط بالمفتاح الموسيقي */}
          <path
            d="M11 33C7.5 26.5 10.5 18.5 18.5 15.5C27 12.2 37.5 17 38.5 26.5C39.3 34.2 33 40.5 24.5 41"
            stroke="#D5AD59"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M14 38.5C21.5 43.5 33.5 41.5 39.5 33"
            stroke="#F0D99E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* مفتاح صول الموسيقي (Treble Clef) باللون الأزرق الملكي */}
          <path
            d="M25.5 7C22 9.5 20.5 14 21.8 18.5L26.8 43.5C27.4 46.8 25.4 49.5 22.2 49.5C19.5 49.5 17.8 47.8 18.2 45.6C18.6 43.8 20.4 43 21.8 44"
            stroke={isDark ? '#FFFFFF' : '#08265C'}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.8 18.5C27.5 14.2 31.2 10.2 29.5 6.8C28.2 4.5 25.8 5.2 25.5 7"
            stroke={isDark ? '#F0D99E' : '#104A9C'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23.5 23.5C17.2 24.5 14.2 29.2 15.6 34.2C17 39 22.8 40.8 27.8 38.6C32.2 36.6 33.6 31.4 30.8 27.6C28.5 24.5 24.2 24.6 21.8 27.8C20.2 29.8 20.6 32.8 22.8 34.2"
            stroke={isDark ? '#FFFFFF' : '#08265C'}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* نجمة ذهبية فنية صغيرة */}
          <path
            d="M37 11L38.1 13.4L40.5 14.5L38.1 15.6L37 18L35.9 15.6L33.5 14.5L35.9 13.4L37 11Z"
            fill="#D5AD59"
          />
        </svg>
      </span>

      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="flex items-center gap-2">
            <span
              className={cn(
                'font-display text-lg sm:text-xl font-extrabold tracking-tight',
                isDark ? 'text-[#FFFFFF]' : 'text-[#08265C]'
              )}
            >
              {BRAND.nameAr}
            </span>
            <span
              className="h-4 w-[1.5px] bg-[#D5AD59]"
              aria-hidden="true"
            />
            <span
              dir="ltr"
              className={cn(
                'font-display text-base sm:text-lg font-bold tracking-[0.14em]',
                isDark ? 'text-[#F0D99E]' : 'text-[#08265C]'
              )}
            >
              {BRAND.nameEn}
            </span>
          </span>
          <span
            className={cn(
              'text-[10.5px] sm:text-[11px] font-medium',
              isDark ? 'text-[#EAF1FC]/80' : 'text-[#718096]'
            )}
          >
            {BRAND.subtitleAr}
          </span>
        </span>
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
