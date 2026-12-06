'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, ShieldCheck, Wallet } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { BRAND } from '@/lib/constants/design-tokens';
import { FOUNDATIONAL_CATEGORIES } from '@/lib/constants/categories';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function PublicFooter() {
  const { dict } = useLanguage();

  return (
    <footer className="border-t border-[#C6A15B]/20 bg-[#101010] text-[#F7F4ED]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-sm font-medium text-[#E2C98F]">{BRAND.sloganAr}</p>
            <p className="text-xs leading-relaxed text-[#929292]">
              منصة احترافية لحجز الفنانين والفرق الموسيقية والمكاتب الفنية وخدمات تنظيم المناسبات، مبنية بمعايير تعاقدية ومالية وأمنية صارمة.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-[#929292]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/10 bg-[#191919] px-2.5 py-1">
                <Wallet className="h-3.5 w-3.5 text-[#C6A15B]" />
                العملة الأساسية: الريال اليمني (YER) + عملات متعددة
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F4ED]/10 bg-[#191919] px-2.5 py-1">
                <Lock className="h-3.5 w-3.5 text-[#238B65]" />
                حماية كاملة لخصوصية العملاء
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#E2C98F]">
              التصنيفات الفنية المعتمدة
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#929292]">
              {FOUNDATIONAL_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/artists?category=${cat.slug}`}
                    className="transition hover:text-[#E2C98F]"
                  >
                    {cat.nameAr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold text-[#E2C98F]">
              البوابات المستقلة للنظام (RBAC)
            </h3>
            <ul className="space-y-2.5 text-xs text-[#929292]">
              <li>
                <Link href="/account" className="hover:text-[#E2C98F] transition">
                  بوابة العميل (حجوزاتي، الاتفاقيات، السندات، المحادثات)
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-[#E2C98F] transition">
                  استوديو الفنان والمكتب الفني (الملف، التقويم، الأسعار، العروض)
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#E2C98F] transition">
                  لوحة الإدارة الملكية (Super Admin Dashboard)
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#E2C98F] transition">
                  ضمان الفنان البديل للطوارئ وسياسة التعاقد
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F7F4ED]/10 pt-6 text-xs text-[#929292] sm:flex-row sm:items-center">
          <p>{dict.footer.rights}</p>
          <p className="inline-flex items-center gap-1.5 text-[#929292]">
            <ShieldCheck className="h-4 w-4 text-[#238B65]" />
            {dict.footer.privacyNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
