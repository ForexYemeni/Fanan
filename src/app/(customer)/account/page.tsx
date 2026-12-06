'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CalendarCheck,
  FileSignature,
  Heart,
  MessageSquareLock,
  Receipt,
} from 'lucide-react';
import { PortalShell, type PortalNavItem } from '@/components/layout/PortalShell';
import { StatCard } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';
import { DEFAULT_CURRENCY_CODE, formatMoney } from '@/lib/currency';

const CUSTOMER_TABS: PortalNavItem[] = [
  { id: 'bookings', label: 'حجوزاتي وطلباتي' },
  { id: 'favorites', label: 'المفضلة' },
  { id: 'payments', label: 'المدفوعات وسندات التحويل' },
  { id: 'agreements', label: 'اتفاقيات الحجز المعتمدة' },
  { id: 'chats', label: 'المحادثات الخاصة بالحجز' },
];

export default function CustomerAccountPortalPage() {
  const [activeTab, setActiveTab] = useState<string>('bookings');

  return (
    <PortalShell
      portalTitle="لوحة العميل"
      roleBadge="CUSTOMER"
      subtitle="متابعة طلبات الحجز، عروض الأسعار، الاتفاقيات الرسمية، السندات، والمحادثات المحمية"
      navItems={CUSTOMER_TABS}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="الحجوزات النشطة"
          value="0"
          icon={<CalendarCheck className="h-5 w-5" />}
        />
        <StatCard
          label="الفنانون في المفضلة"
          value="0"
          icon={<Heart className="h-5 w-5" />}
        />
        <StatCard
          label="المدفوعات المعتمدة"
          value={formatMoney(0, DEFAULT_CURRENCY_CODE)}
          accent="success"
          icon={<Receipt className="h-5 w-5" />}
        />
        <StatCard
          label="المحادثات الجارية"
          value="0"
          icon={<MessageSquareLock className="h-5 w-5" />}
        />
      </div>

      <LuxuryEmptyState
        icon={<FileSignature className="h-6 w-6" />}
        title="لا توجد حجوزات أو معاملات مسجلة حالياً"
        description="جميع حجوزاتك، عروض الأسعار المتبادلة، الاتفاقيات الموقعة، وسندات التحويل البنكية ستظهر هنا بخصوصية تامة فور تسجيل الدخول وإرسال طلب حجز."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/artists"
              className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#E2C98F] px-5 text-xs font-bold text-[#101010]"
            >
              استكشاف الفنانين
            </Link>
            <Link
              href="/book"
              className="inline-flex h-10 items-center rounded-xl border border-[#C6A15B]/55 px-5 text-xs font-semibold text-[#E2C98F]"
            >
              معاينة معالج الحجز (8 خطوات)
            </Link>
          </div>
        }
      />
    </PortalShell>
  );
}
