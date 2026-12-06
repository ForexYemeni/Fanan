'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, Shield, User, X } from 'lucide-react';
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
    <div className="min-h-screen bg-[#F7F9FD] text-[#14213D]">
      {/* هيدر لوحة التحكم الموحد بالخلفية البيضاء والهوية الزرقاء الملكية */}
      <header className="sticky top-0 z-30 border-b border-[#EAF1FC] bg-[#FFFFFF]/95 shadow-[0_4px_20px_-8px_rgba(8,38,92,0.08)] backdrop-blur-md">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="تبديل قائمة اللوحة"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#08265C] text-[#FFFFFF] lg:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <BrandLogo compact />
            <div className="hidden sm:block h-7 w-px bg-[#EAF1FC]" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate font-display text-base font-extrabold text-[#08265C] sm:text-lg">
                  {portalTitle}
                </h1>
                <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-[#D5AD59]/45 bg-[#EAF1FC] px-2.5 py-0.5 text-[11px] font-bold text-[#08265C]">
                  <Shield className="h-3 w-3 text-[#D5AD59]" />
                  {roleBadge}
                </span>
              </div>
              <p className="hidden sm:block truncate text-xs text-[#718096]">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-xs font-bold text-[#08265C] transition hover:border-[#104A9C]/35 hover:bg-[#EAF1FC]"
            >
              <span>الرئيسية</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#104A9C]" />
            </Link>
            <Link
              href="/login"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#08265C] px-3.5 sm:px-4 text-xs font-bold text-[#FFFFFF] shadow-sm transition hover:bg-[#104A9C]"
            >
              <User className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">تسجيل الدخول</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:px-8">
        {/* القائمة الجانبية الفاخرة */}
        <aside
          className={cn(
            'lg:col-span-3',
            drawerOpen ? 'block' : 'hidden lg:block'
          )}
        >
          <nav
            aria-label={portalTitle}
            className="sticky top-24 space-y-1.5 rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] p-3 shadow-card"
          >
            <div className="mb-2 border-b border-[#EAF1FC] px-3 pb-2.5">
              <p className="text-[11px] font-bold text-[#718096]">أقسام البوابة</p>
            </div>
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
                    'flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-start text-sm font-bold transition-all',
                    isSelected
                      ? 'bg-gradient-to-l from-[#08265C] to-[#104A9C] text-[#FFFFFF] shadow-sm'
                      : 'text-[#14213D] hover:bg-[#F7F9FD] hover:text-[#08265C]'
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-bold',
                        isSelected
                          ? 'bg-[#D5AD59] text-[#08265C]'
                          : 'bg-[#EAF1FC] text-[#08265C]'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* منطقة العمل الرئيسية */}
        <main className="lg:col-span-9 min-w-0 space-y-6">{children}</main>
      </div>
    </div>
  );
}
