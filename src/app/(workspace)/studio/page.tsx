'use client';

import React, { useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  Coins,
  FileSignature,
  RefreshCcw,
  Sparkles,
  Star,
} from 'lucide-react';
import { PortalShell, type PortalNavItem } from '@/components/layout/PortalShell';
import { LuxuryCard, StatCard } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';
import { DEFAULT_CURRENCY_CODE, formatMoney } from '@/lib/currency';

const STUDIO_TABS: PortalNavItem[] = [
  { id: 'overview', label: 'لوحة الفنان والمكتب' },
  { id: 'calendar', label: 'إدارة التقويم والتوفر', badge: 'تفاعلي' },
  { id: 'profile', label: 'الملف الفني والوسائط' },
  { id: 'pricing', label: 'إدارة الأسعار والخدمات' },
  { id: 'quotes', label: 'عروض الأسعار والاتفاقيات' },
  { id: 'emergency', label: 'الفنان البديل للطوارئ' },
];

export default function ArtistAndOfficeStudioPage() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedDate, setSelectedDate] = useState<string>('');

  return (
    <PortalShell
      portalTitle="استوديو الفنان والمكتب الفني"
      roleBadge="ARTIST / OFFICE"
      subtitle="إدارة متكاملة للملف الفني، الأسعار، تقويم المواعيد، التفاوض، والمستحقات المالية"
      navItems={STUDIO_TABS}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {/* بطاقة ترحيبية فاخرة */}
      <LuxuryCard className="relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/studio-atelier.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#191919]/95 via-[#191919]/90 to-[#191919]/75" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A15B]">
            <Sparkles className="h-3.5 w-3.5" />
            مساحة العمل الاحترافية للفنان المستقل ومدير وموظفي المكتب
          </span>
          <h2 className="font-display text-2xl font-bold text-[#F7F4ED]">
            تحكم كامل بمواعيدك وعقودك ومستحقاتك بالريال اليمني والعملات المعتمدة
          </h2>
          <p className="text-xs leading-relaxed text-[#929292]">
            يدعم الاستوديو الفنان المستقل مباشرة دون الحاجة لمكتب، كما يتيح للمكتب الفني إدارة عدة فنانين وتوزيع الصلاحيات على الموظفين بعزل أمني تام بين المكاتب.
          </p>
        </div>
      </LuxuryCard>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              label="إجمالي الحجوزات"
              value="0"
              hint="الحجوزات المسجلة للحساب"
              icon={<Calendar className="h-5 w-5" />}
            />
            <StatCard
              label="الحجوزات القادمة"
              value="0"
              hint="المواعيد المؤكدة المقبلة"
              accent="success"
              icon={<BadgeCheck className="h-5 w-5" />}
            />
            <StatCard
              label="إجمالي الإيرادات المعتمدة"
              value={formatMoney(0, DEFAULT_CURRENCY_CODE)}
              hint="بعد التحقق من سندات التحويل"
              icon={<Coins className="h-5 w-5" />}
            />
            <StatCard
              label="صافي المستحقات القابلة للتحصيل"
              value={formatMoney(0, DEFAULT_CURRENCY_CODE)}
              hint="بعد خصم عمولة المنصة المثبتة في العقد"
              icon={<FileSignature className="h-5 w-5" />}
            />
            <StatCard
              label="متوسط التقييم العام"
              value="—"
              hint="يُحتسب من الحجوزات المكتملة"
              icon={<Star className="h-5 w-5" />}
            />
            <StatCard
              label="معدل إكمال الحجوزات"
              value="100%"
              hint="سجل التزام خالٍ من الاعتذارات"
              accent="success"
              icon={<RefreshCcw className="h-5 w-5" />}
            />
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="space-y-4">
          <InteractiveCalendar
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          {selectedDate && (
            <LuxuryCard className="p-4 text-xs flex items-center justify-between">
              <span className="text-[#929292]">
                اليوم المحدد لإدارة التوفر أو الحظر اليدوي:{' '}
                <strong className="text-[#E2C98F]">{selectedDate}</strong>
              </span>
              <span className="text-[#238B65]">
                يُربط بقيد PostgreSQL `EXCLUDE USING gist` في المرحلة الرابعة
              </span>
            </LuxuryCard>
          )}
        </div>
      )}

      {(activeTab === 'profile' ||
        activeTab === 'pricing' ||
        activeTab === 'quotes' ||
        activeTab === 'emergency') && (
        <LuxuryEmptyState
          icon={<BadgeCheck className="h-6 w-6" />}
          title="وحدة الاستوديو مجهزة للربط بحساب الفنان أو المكتب"
          description="سجّل دخولك بعد تفعيل قاعدة البيانات والمصادقة في المرحلة الثانية لإدارة ملفك الفني، باقات الأسعار بالريال اليمني، عروض الأسعار، ونظام الاستبدال الطارئ."
        />
      )}
    </PortalShell>
  );
}
