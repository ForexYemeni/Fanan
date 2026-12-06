'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  ChevronLeft,
  Globe,
  Menu,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { cn } from '@/lib/utils/cn';

export function PublicNavbar() {
  const pathname = usePathname();
  const { locale, dict, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/', label: dict.nav.home },
    { href: '/artists', label: dict.nav.exploreArtists },
    { href: '/how-it-works', label: dict.nav.howItWorks },
    { href: '/studio', label: dict.nav.studioPortal },
    { href: '/account', label: dict.nav.customerPortal },
    { href: '/admin', label: dict.nav.adminPortal },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAF1FC] bg-[#FFFFFF]/95 shadow-[0_4px_20px_-8px_rgba(8,38,92,0.08)] backdrop-blur-md">
      <div className="mx-auto flex h-[72px] sm:h-20 max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8">
        {/* اليمين في RTL: زر حساب المستخدم الدائري الكحلي + الشعار الملكي */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link
            href="/login"
            aria-label="حساب المستخدم وتسجيل الدخول"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#08265C] text-[#FFFFFF] shadow-sm ring-2 ring-[#EAF1FC] transition hover:bg-[#104A9C]"
          >
            <User className="h-5 w-5" strokeWidth={2} />
          </Link>
          <BrandLogo />
        </div>

        {/* الوسط (سطح المكتب): روابط التنقل الرئيسية */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden xl:flex items-center gap-1"
        >
          {navLinks.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-semibold transition-all',
                  isActive
                    ? 'bg-[#EAF1FC] text-[#08265C] shadow-xs'
                    : 'text-[#14213D]/80 hover:bg-[#F7F9FD] hover:text-[#08265C]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* اليسار في RTL: زر اللغة + أزرار سطح المكتب + زر القائمة الكحلي كما في المرجع */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="تبديل لغة العرض"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#EAF1FC] bg-[#F7F9FD] px-3 sm:px-3.5 text-xs font-bold text-[#08265C] transition hover:border-[#104A9C]/35 hover:bg-[#EAF1FC]/60"
          >
            <ChevronDown className="h-3.5 w-3.5 text-[#718096]" />
            <Globe className="h-3.5 w-3.5 text-[#08265C]" />
            <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <Link
            href="/register"
            className="hidden md:inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gold-cta px-4 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E] transition hover:brightness-105"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>{dict.nav.register}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="فتح القائمة الرئيسية"
            className="flex h-10 w-11 items-center justify-center rounded-xl bg-[#08265C] text-[#FFFFFF] shadow-sm transition hover:bg-[#104A9C] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة الفاخرة للهواتف والأجهزة اللوحية */}
      {mobileOpen && (
        <div className="border-t border-[#EAF1FC] bg-[#FFFFFF] px-4 py-5 shadow-cardHover xl:hidden">
          <nav className="flex flex-col gap-2" aria-label="قائمة الجوال">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-bold transition',
                    isActive
                      ? 'border-[#104A9C]/30 bg-[#EAF1FC] text-[#08265C]'
                      : 'border-[#EAF1FC] bg-[#F7F9FD] text-[#14213D] hover:border-[#104A9C]/30'
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronLeft className="h-4 w-4 text-[#104A9C]" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#EAF1FC] pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#08265C]/25 bg-[#FFFFFF] text-xs font-bold text-[#08265C]"
            >
              <User className="h-4 w-4" />
              {dict.nav.login}
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-gold-cta text-xs font-bold text-[#08265C] shadow-goldCta"
            >
              <ShieldCheck className="h-4 w-4" />
              {dict.nav.register}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
