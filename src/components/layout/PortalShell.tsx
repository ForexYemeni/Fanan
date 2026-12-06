'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, Shield, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/utils/cn';

export interface PortalNavItem {
  id: string;
  label: string;
  badge?: string;
}

interface PortalShellProps {
  portalTitle: string;
  roleBadge: string;
  subtitle: string;
  navItems: PortalNavItem[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  children: React.ReactNode;
}

export function PortalShell({
  portalTitle,
  roleBadge,
  subtitle,
  navItems,
  activeTab,
  onSelectTab,
  children,
}: PortalShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#101010] text-[#F7F4ED]">
      {/* الشريط العلوي للوحة التحكم */}
      <header className="sticky top-0 z-30 border-b border-[#C6A15B]/20 bg-[#101010]/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="تبديل قائمة اللوحة"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#191919] lg:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <BrandLogo compact />
            <div className="h-6 w-px bg-[#F7F4ED]/10" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-base font-bold text-[#F7F4ED] sm:text-lg">
                  {portalTitle}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/45 bg-[#C6A15B]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#E2C98F]">
                  <Shield className="h-3 w-3" />
                  {roleBadge}
                </span>
              </div>
              <p className="text-xs text-[#929292]">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#F7F4ED]/12 bg-[#191919] px-3.5 text-xs font-medium text-[#E2C98F] transition hover:border-[#C6A15B]/50"
            >
              <span>الواجهة العامة</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/login"
              className="inline-flex h-9 items-center rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#E2C98F] px-3.5 text-xs font-semibold text-[#101010]"
            >
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* القائمة الجانبية */}
        <aside
          className={cn(
            'lg:col-span-3',
            drawerOpen ? 'block' : 'hidden lg:block'
          )}
        >
          <nav
            aria-label={portalTitle}
            className="sticky top-24 space-y-1.5 rounded-royal border border-[#F7F4ED]/10 bg-[#191919] p-3"
          >
            {navItems.map((item) => {
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    setDrawerOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-start text-sm font-medium transition',
                    isSelected
                      ? 'bg-gradient-to-l from-[#C6A15B]/25 to-[#C6A15B]/10 text-[#E2C98F] border border-[#C6A15B]/45'
                      : 'text-[#F7F4ED]/80 hover:bg-[#101010] hover:text-[#F7F4ED]'
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-[#101010] px-2 py-0.5 text-[11px] text-[#C6A15B]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* المحتوى الرئيسي */}
        <main className="lg:col-span-9 space-y-6">{children}</main>
      </div>
    </div>
  );
}
