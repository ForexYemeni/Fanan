'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, LayoutGrid, Menu, ShieldCheck, Sparkles, UserCircle2, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 border-b border-[#C6A15B]/20 bg-[#101010]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* روابط سطح المكتب */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-1"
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
                  'rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#C6A15B]/15 text-[#E2C98F] border border-[#C6A15B]/35'
                    : 'text-[#F7F4ED]/80 hover:text-[#E2C98F] hover:bg-[#191919]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* أزرار اللغة والدخول */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="تبديل لغة العرض"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#F7F4ED]/12 bg-[#191919] px-3 text-xs font-medium text-[#E2C98F] transition hover:border-[#C6A15B]/50"
          >
            <Globe className="h-3.5 w-3.5 text-[#C6A15B]" />
            <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#C6A15B]/50 px-4 text-xs font-semibold text-[#E2C98F] transition hover:bg-[#C6A15B]/12"
          >
            {dict.nav.login}
          </Link>

          <Link
            href="/register"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#C6A15B] via-[#E2C98F] to-[#C6A15B] px-4 text-xs font-semibold text-[#101010] shadow-goldGlow transition hover:brightness-105"
          >
            {dict.nav.register}
          </Link>
        </div>

        {/* زر القائمة للهواتف (Mobile First) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="تبديل لغة العرض"
            className="inline-flex h-10 items-center gap-1 rounded-xl border border-[#F7F4ED]/12 bg-[#191919] px-2.5 text-xs font-medium text-[#E2C98F]"
          >
            <Globe className="h-3.5 w-3.5 text-[#C6A15B]" />
            <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="فتح القائمة الرئيسية"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#191919] text-[#F7F4ED]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة للجوال */}
      {mobileOpen && (
        <div className="border-t border-[#C6A15B]/20 bg-[#191919] px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="قائمة الجوال">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl border border-[#F7F4ED]/8 bg-[#101010] px-4 py-3 text-sm font-medium text-[#F7F4ED] hover:border-[#C6A15B]/45"
              >
                <span>{item.label}</span>
                <Sparkles className="h-3.5 w-3.5 text-[#C6A15B]" />
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#F7F4ED]/10 pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#C6A15B]/55 text-xs font-semibold text-[#E2C98F]"
            >
              <UserCircle2 className="h-4 w-4" />
              {dict.nav.login}
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#E2C98F] text-xs font-semibold text-[#101010]"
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
