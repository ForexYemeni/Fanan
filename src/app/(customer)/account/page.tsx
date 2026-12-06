'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CalendarCheck,
  FileSignature,
  Handshake,
  Heart,
  MessageSquareLock,
  Receipt,
  Settings,
  UploadCloud,
} from 'lucide-react';
import { PortalShell, type PortalNavItem } from '@/components/layout/PortalShell';
import { StatCard } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';
import { DEFAULT_CURRENCY_CODE, formatMoney } from '@/lib/currency';

const CUSTOMER_TABS: PortalNavItem[] = [
  { id: 'bookings', label: 'حجوزاتي وطلباتي' },
  { id: 'quotes', label: 'عروض الأسعار والتفاوض' },
  { id: 'agreements', label: 'اتفاقيات الحجز المعتمدة' },
  { id: 'payments', label: 'المدفوعات وسندات التحويل' },
  { id: 'chats', label: 'المحادثات الخاصة بالحجز' },
  { id: 'favorites', label: 'الفنانون المفضلون' },
  { id: 'settings', label: 'إعدادات الحساب والخصوصية' },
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

      {activeTab === 'quotes' && (
        <LuxuryEmptyState
          icon={<Handshake className="h-6 w-6" />}
          title="لا توجد عروض أسعار قيد التفاوض حالياً"
          description="عند إرسال طلب حجز، ستتمكن هنا من قبول عرض السعر أو رفضه أو تقديم عرض سعر مضاد مع حفظ السجل التاريخي الكامل."
        />
      )}

      {activeTab === 'payments' && (
        <LuxuryEmptyState
          icon={<UploadCloud className="h-6 w-6" />}
          title="سجل المدفوعات ورفع سندات التحويل"
          description="بعد اعتماد الاتفاقية، يمكنك رفع صورة سند التحويل البنكي وتحديد المبلغ ووسيلة الدفع ورقم العملية في تخزين خاص محمي لمراجعته واعتماده."
        />
      )}

      {activeTab === 'chats' && (
        <LuxuryEmptyState
          icon={<MessageSquareLock className="h-6 w-6" />}
          title="محادثاتك الخاصة المرتبطة بالحجوزات"
          description="جميع محادثاتك مع الفنانين أو المكاتب الفنية مشفرة ومعزولة لكل حجز، ولا يمكن لأي طرف غير مصرح له الاطلاع عليها."
        />
      )}

      {activeTab === 'settings' && (
        <LuxuryEmptyState
          icon={<Settings className="h-6 w-6" />}
          title="إعدادات حساب العميل والخصوصية"
          description="بيانات التواصل الخاصة بك محمية بالكامل ولا تظهر أبداً في الصفحات العامة للمنصة."
        />
      )}

      {(activeTab === 'bookings' ||
        activeTab === 'agreements' ||
        activeTab === 'favorites') && (
        <LuxuryEmptyState
          icon={<FileSignature className="h-6 w-6" />}
          title="لا توجد حجوزات أو اتفاقيات مسجلة حالياً"
          description="جميع حجوزاتك، قائمة الفنانين المفضلين، والاتفاقيات الرسمية الموقعة ستظهر هنا بخصوصية تامة فور تسجيل الدخول وإرسال طلب حجز."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/artists"
                className="inline-flex min-h-[42px] items-center rounded-full bg-gold-cta px-6 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E]"
              >
                استكشاف الفنانين
              </Link>
              <Link
                href="/book"
                className="inline-flex min-h-[42px] items-center rounded-full border border-[#08265C]/25 bg-[#FFFFFF] px-5 text-xs font-bold text-[#08265C] hover:bg-[#EAF1FC]/60 transition"
              >
                معاينة معالج الحجز (8 خطوات)
              </Link>
            </div>
          }
        />
      )}
    </PortalShell>
  );
}
