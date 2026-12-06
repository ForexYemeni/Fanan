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
    <footer className="relative overflow-hidden border-t-2 border-[#D5AD59]/60 bg-gradient-to-b from-[#08265C] to-[#061B42] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="onDark" />
            <p className="text-sm font-bold text-[#F0D99E]">{BRAND.sloganAr}</p>
            <p className="text-xs leading-relaxed text-[#EAF1FC]/80">
              منصة تجارية متكاملة لحجز الفنانين والفرق الموسيقية والمكاتب الفنية وخدمات تنظيم المناسبات، بمعايير تعاقدية ومالية وأمنية موثوقة.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-[#EAF1FC]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAF1FC]/15 bg-[#FFFFFF]/8 px-3 py-1">
                <Wallet className="h-3.5 w-3.5 text-[#D5AD59]" />
                العملة الأساسية: الريال اليمني (YER) + عملات متعددة
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAF1FC]/15 bg-[#FFFFFF]/8 px-3 py-1">
                <Lock className="h-3.5 w-3.5 text-[#168B68]" />
                حماية كاملة لخصوصية العملاء
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#F0D99E]">
              التصنيفات الفنية المعتمدة
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-[#EAF1FC]/85">
              {FOUNDATIONAL_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/artists?category=${cat.slug}`}
                    className="transition hover:text-[#F0D99E]"
                  >
                    {cat.nameAr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold text-[#F0D99E]">
              البوابات المستقلة للنظام (RBAC)
            </h3>
            <ul className="space-y-2.5 text-xs text-[#EAF1FC]/85">
              <li>
                <Link href="/account" className="hover:text-[#F0D99E] transition">
                  لوحة العميل (حجوزاتي، الاتفاقيات، السندات، المحادثات)
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-[#F0D99E] transition">
                  استوديو الفنان والمكتب الفني (الملف، التقويم، الأسعار، العروض)
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#F0D99E] transition">
                  لوحة الإدارة الرئيسية (Super Admin Dashboard)
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-[#F0D99E] transition"
                >
                  ضمان الفنان البديل للطوارئ وسياسة التعاقد
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EAF1FC]/15 pt-6 text-xs text-[#EAF1FC]/75 sm:flex-row sm:items-center">
          <p>{dict.footer.rights}</p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#D5AD59] shrink-0" />
            <span>{dict.footer.privacyNote}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
