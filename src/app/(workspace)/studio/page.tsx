'use client';

import React, { useState } from 'react';
import {
  BadgeCheck,
  Building2,
  Calendar,
  Coins,
  FileSignature,
  Handshake,
  MessageSquareLock,
  Music,
  RefreshCcw,
  Settings,
  Sparkles,
  Star,
} from 'lucide-react';
import { PortalShell, type PortalNavItem } from '@/components/layout/PortalShell';
import { LuxuryCard, StatCard } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';
import { DEFAULT_CURRENCY_CODE, formatMoney } from '@/lib/currency';
import { cn } from '@/lib/utils/cn';

const STUDIO_TABS: PortalNavItem[] = [
  { id: 'overview', label: 'نظرة عامة والإحصائيات' },
  { id: 'calendar', label: 'إدارة التقويم والتوفر', badge: 'تفاعلي' },
  { id: 'office', label: 'إدارة المكتب والموظفين' },
  { id: 'profile', label: 'الملف الفني والوسائط' },
  { id: 'pricing', label: 'الأسعار والخدمات الإضافية' },
  { id: 'quotes', label: 'عروض الأسعار والاتفاقيات' },
  { id: 'chats', label: 'المحادثات المرتبطة بالحجز' },
  { id: 'emergency', label: 'الفنان البديل للطوارئ' },
  { id: 'settings', label: 'إعدادات الحساب' },
];

export default function ArtistAndOfficeStudioPage() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [workspaceRoleView, setWorkspaceRoleView] = useState<'ARTIST' | 'OFFICE'>(
    'ARTIST'
  );
  const [selectedDate, setSelectedDate] = useState<string>('');

  return (
    <PortalShell
      portalTitle="استوديو الفنان والمكتب الفني"
      roleBadge={workspaceRoleView === 'ARTIST' ? 'ARTIST' : 'OFFICE_MANAGER'}
      subtitle="مساحة عمل موحدة للفنان المستقل ومدير وموظفي المكتب الفني بعزل أمني كامل"
      navItems={STUDIO_TABS}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {/* بطاقة الغلاف المعمارية بالهوية الزرقاء الملكية والبيضاء والذهبية */}
      <div className="relative overflow-hidden rounded-royal border border-[#D5AD59]/45 bg-gradient-to-l from-[#08265C] via-[#104A9C] to-[#061B42] p-6 sm:p-8 text-[#FFFFFF] shadow-cardHover">
        <div className="pointer-events-none absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/studio-navy-lounge.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#08265C]/95 via-[#08265C]/85 to-[#061B42]/75" />
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D99E]/45 bg-[#FFFFFF]/10 px-3 py-1 text-xs font-bold text-[#F0D99E]">
              <Sparkles className="h-3.5 w-3.5 text-[#D5AD59]" />
              بوابة الفنانين ومديري المكاتب الفنية
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#FFFFFF]">
              إدارة احترافية للمواعيد والعقود والمستحقات بالريال اليمني والعملات المعتمدة
            </h2>
            <p className="text-xs leading-relaxed text-[#EAF1FC]/85">
              يدعم النظام الفنان المستقل مباشرة، كما يتيح للمكتب الفني إدارة عدة فنانين وتحديد صلاحيات الموظفين دون الاطلاع على بيانات أي مكتب آخر.
            </p>
          </div>

          {/* مبدل نمط العرض (لوحة الفنان / لوحة مدير المكتب) */}
          <div className="inline-flex shrink-0 rounded-full border border-[#FFFFFF]/20 bg-[#061B42]/70 p-1">
            <button
              type="button"
              onClick={() => setWorkspaceRoleView('ARTIST')}
              className={cn(
                'inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-bold transition',
                workspaceRoleView === 'ARTIST'
                  ? 'bg-gold-cta text-[#08265C] shadow-sm'
                  : 'text-[#EAF1FC] hover:text-[#FFFFFF]'
              )}
            >
              <Music className="h-3.5 w-3.5" />
              لوحة الفنان
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceRoleView('OFFICE')}
              className={cn(
                'inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-bold transition',
                workspaceRoleView === 'OFFICE'
                  ? 'bg-gold-cta text-[#08265C] shadow-sm'
                  : 'text-[#EAF1FC] hover:text-[#FFFFFF]'
              )}
            >
              <Building2 className="h-3.5 w-3.5" />
              لوحة مدير المكتب
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'overview' && (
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
            accent="gold"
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
      )}

      {activeTab === 'calendar' && (
        <div className="space-y-4">
          <InteractiveCalendar
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          {selectedDate && (
            <LuxuryCard className="p-4 text-xs flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#718096]">
                اليوم المحدد لإدارة التوفر أو الحظر اليدوي:{' '}
                <strong className="text-[#08265C]">{selectedDate}</strong>
              </span>
              <span className="font-bold text-[#168B68]">
                محمي بقيد PostgreSQL `EXCLUDE USING gist` ضد تضارب المواعيد
              </span>
            </LuxuryCard>
          )}
        </div>
      )}

      {activeTab === 'office' && (
        <LuxuryEmptyState
          icon={<Building2 className="h-6 w-6" />}
          title="إدارة المكتب الفني، الفنانين التابعين، وصلاحيات الموظفين"
          description="يتيح هذا القسم لمدير المكتب ربط عدة فنانين بالمكتب، وإضافة موظفي المكتب بصلاحيات دقيقة (التقويم، العروض، المالية، التقارير) مع عزل كامل عن بقية المكاتب."
        />
      )}

      {activeTab === 'quotes' && (
        <LuxuryEmptyState
          icon={<Handshake className="h-6 w-6" />}
          title="عروض الأسعار، العروض المضادة، والاتفاقيات الرسمية"
          description="أرسل عروض الأسعار للعملاء بالريال اليمني أو العملة المعتمدة، وراجع العروض المضادة وسندات التحويل والاتفاقيات الموثّقة."
        />
      )}

      {activeTab === 'chats' && (
        <LuxuryEmptyState
          icon={<MessageSquareLock className="h-6 w-6" />}
          title="المحادثات الفورية المرتبطة بالحجوزات"
          description="تفتح قناة محادثة خاصة ومحمية لكل طلب حجز لتبادل التفاصيل والملفات وعروض الأسعار وسندات التحويل بأمان."
        />
      )}

      {activeTab === 'settings' && (
        <LuxuryEmptyState
          icon={<Settings className="h-6 w-6" />}
          title="إعدادات الحساب والتنبيهات والعملة المفضلة"
          description="إدارة بيانات الدخول، إشعارات الحجوزات، وتفضيلات المنطقة الزمنية وعرض الأسعار."
        />
      )}

      {(activeTab === 'profile' ||
        activeTab === 'pricing' ||
        activeTab === 'emergency') && (
        <LuxuryEmptyState
          icon={<BadgeCheck className="h-6 w-6" />}
          title="وحدة الاستوديو مجهزة للربط بحساب الفنان أو المكتب"
          description="سجّل دخولك بعد تفعيل قاعدة البيانات والمصادقة في المرحلة الثانية لإدارة ملفك الفني، باقات الأسعار بالريال اليمني، ونظام الفنان البديل للطوارئ."
        />
      )}
    </PortalShell>
  );
}
