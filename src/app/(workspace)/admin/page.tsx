'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  Coins,
  FileCheck2,
  Layers,
  Lock,
  Percent,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import { PortalShell, type PortalNavItem } from '@/components/layout/PortalShell';
import { LuxuryCard, StatCard } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import { FOUNDATIONAL_CATEGORIES } from '@/lib/constants/categories';
import {
  calculateBookingFinancials,
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PLATFORM_COMMISSION_PERCENT,
  formatMoney,
  INITIAL_CURRENCIES,
  type CurrencyConfig,
} from '@/lib/currency';

const ADMIN_TABS: PortalNavItem[] = [
  { id: 'overview', label: 'نظرة عامة والمؤشرات' },
  { id: 'currencies', label: 'إعدادات العملات والعمولة', badge: 'YER • 10%' },
  { id: 'artists', label: 'إدارة وتوثيق الفنانين' },
  { id: 'offices', label: 'إدارة المكاتب والموظفين' },
  { id: 'categories', label: 'إدارة التصنيفات الفنية', badge: '10' },
  { id: 'users', label: 'المستخدمون وسجل التدقيق' },
  { id: 'disputes', label: 'الشكاوى ومراجعة السندات' },
];

export default function SuperAdminPortalPage() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [currencies, setCurrencies] = useState<CurrencyConfig[]>([
    ...INITIAL_CURRENCIES,
  ]);
  const [defaultCommission, setDefaultCommission] = useState<number>(
    DEFAULT_PLATFORM_COMMISSION_PERCENT
  );
  const [artistCustomCommission, setArtistCustomCommission] = useState<string>('');
  const [sampleAmount, setSampleAmount] = useState<number>(300000);

  const defaultCurrencyObj =
    currencies.find((c) => c.isDefault) ?? currencies[0];

  const toggleCurrencyActive = (code: string) => {
    setCurrencies((prev) =>
      prev.map((item) => {
        if (item.code !== code || item.isDefault) return item;
        return { ...item, isActive: !item.isActive };
      })
    );
  };

  const setAsDefaultCurrency = (code: string) => {
    setCurrencies((prev) =>
      prev.map((item) => ({
        ...item,
        isDefault: item.code === code,
        isActive: item.code === code ? true : item.isActive,
      }))
    );
  };

  const parsedCustom =
    artistCustomCommission.trim() !== '' ? Number(artistCustomCommission) : null;

  const breakdown = calculateBookingFinancials({
    grossAmount: Number.isFinite(sampleAmount) && sampleAmount >= 0 ? sampleAmount : 0,
    currencyCode: defaultCurrencyObj.code,
    platformDefaultPercent: defaultCommission,
    artistCustomPercent:
      parsedCustom !== null &&
      Number.isFinite(parsedCustom) &&
      parsedCustom >= 0 &&
      parsedCustom <= 100
        ? parsedCustom
        : null,
  });

  return (
    <PortalShell
      portalTitle="لوحة الإدارة الملكية"
      roleBadge="SUPER_ADMIN"
      subtitle="المركز السيادي لإدارة الفنانين، المكاتب، العملات، العمولات، السندات، والشكاوى"
      navItems={ADMIN_TABS}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {/* شريط حالة الحماية والمرحلة */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C6A15B]/35 bg-[#191919] px-4 py-3 text-xs">
        <div className="flex items-center gap-2 text-[#E2C98F]">
          <Lock className="h-4 w-4 text-[#C6A15B]" />
          <span>
            هيكل لوحة الإدارة (PHASE 1) — تُقفل هذه البوابة بصلاحية `SUPER_ADMIN` على الخادم وقاعدة البيانات في المرحلة الثانية.
          </span>
        </div>
        <span className="rounded-lg bg-[#101010] px-2.5 py-1 text-[#238B65] font-medium">
          العملة الافتراضية النشطة: {defaultCurrencyObj.nameAr} ({defaultCurrencyObj.code})
        </span>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* المؤشرات الـ 11 الإلزامية بقيم حقيقية صفرية قبل تسجيل البيانات */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard
              label="إجمالي المستخدمين"
              value="0"
              hint="عملاء، فنانون، مديرو وموظفو مكاتب"
              icon={<Users className="h-5 w-5" />}
            />
            <StatCard
              label="إجمالي الفنانين"
              value="0"
              hint="المستقلون والتابعون للمكاتب"
              icon={<BadgeCheck className="h-5 w-5" />}
            />
            <StatCard
              label="إجمالي المكاتب الفنية"
              value="0"
              hint="المكاتب المعتمدة النشطة"
              icon={<Building2 className="h-5 w-5" />}
            />
            <StatCard
              label="الحجوزات الجديدة (قيد المراجعة)"
              value="0"
              hint="طلبات الحجز المبدئية النشطة"
              icon={<FileCheck2 className="h-5 w-5" />}
            />
            <StatCard
              label="الحجوزات المؤكدة"
              value="0"
              hint="بموجب اتفاقيات سارية"
              accent="success"
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
            <StatCard
              label="الحجوزات المكتملة"
              value="0"
              hint="مناسبات أُنجزت بنجاح"
              accent="success"
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
            <StatCard
              label="الحجوزات الملغاة"
              value="0"
              hint="وفق سياسة الإلغاء الموثّقة"
              accent="danger"
              icon={<XCircle className="h-5 w-5" />}
            />
            <StatCard
              label="إجمالي قيمة الحجوزات"
              value={formatMoney(0, defaultCurrencyObj.code)}
              hint="إجمالي العقود المعتمدة"
              icon={<Wallet className="h-5 w-5" />}
            />
            <StatCard
              label={`عمولات المنصة (افتراضي ${defaultCommission}%)`}
              value={formatMoney(0, defaultCurrencyObj.code)}
              hint="قابلة للتخصيص لكل فنان أو مكتب"
              icon={<Percent className="h-5 w-5" />}
            />
            <StatCard
              label="مستحقات الفنانين والمكاتب"
              value={formatMoney(0, defaultCurrencyObj.code)}
              hint="صافي المستحقات بعد العمولة"
              icon={<Coins className="h-5 w-5" />}
            />
            <StatCard
              label="التحويلات والسندات المعلقة"
              value="0"
              hint="سندات بانتظار المراجعة والتحقق"
              accent="neutral"
              icon={<AlertTriangle className="h-5 w-5" />}
            />
          </div>
        </div>
      )}

      {activeTab === 'currencies' && (
        <div className="space-y-6">
          <LuxuryCard goldBorder className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F4ED]/10 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#F7F4ED]">
                  إعدادات التحكم بأنواع العملات
                </h2>
                <p className="mt-1 text-xs text-[#929292]">
                  العملة الافتراضية المعتمدة هي الريال اليمني (`{DEFAULT_CURRENCY_CODE}`)، مع إمكانية تفعيل أو تعطيل العملات الإضافية وتحديد العملة الرئيسية للمنصة.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-[#F7F4ED]/10 text-[#929292]">
                    <th className="py-3 text-start font-medium">رمز العملة</th>
                    <th className="py-3 text-start font-medium">الاسم بالعربية</th>
                    <th className="py-3 text-start font-medium">الرمز المختصر</th>
                    <th className="py-3 text-start font-medium">الخانات العشرية</th>
                    <th className="py-3 text-start font-medium">الحالة</th>
                    <th className="py-3 text-start font-medium">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F7F4ED]/8">
                  {currencies.map((cur) => (
                    <tr key={cur.code}>
                      <td className="py-3.5 font-bold text-[#E2C98F]">
                        {cur.code}
                      </td>
                      <td className="py-3.5 text-[#F7F4ED]">{cur.nameAr}</td>
                      <td className="py-3.5 text-[#929292]">{cur.symbolAr}</td>
                      <td className="py-3.5 text-[#929292]">{cur.decimals}</td>
                      <td className="py-3.5">
                        {cur.isDefault ? (
                          <span className="rounded-full border border-[#C6A15B]/50 bg-[#C6A15B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#E2C98F]">
                            افتراضية نشطة
                          </span>
                        ) : cur.isActive ? (
                          <span className="rounded-full border border-[#238B65]/50 bg-[#238B65]/15 px-2.5 py-0.5 text-[11px] text-[#F7F4ED]">
                            مفعّلة
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#929292]/40 bg-[#101010] px-2.5 py-0.5 text-[11px] text-[#929292]">
                            معطّلة
                          </span>
                        )}
                      </td>
                      <td className="py-3.5">
                        <div className="flex flex-wrap gap-2">
                          {!cur.isDefault && (
                            <button
                              type="button"
                              onClick={() => setAsDefaultCurrency(cur.code)}
                              className="rounded-lg border border-[#C6A15B]/45 px-2.5 py-1 text-[11px] text-[#E2C98F] hover:bg-[#C6A15B]/15"
                            >
                              تعيين كافتراضية
                            </button>
                          )}
                          {!cur.isDefault && (
                            <button
                              type="button"
                              onClick={() => toggleCurrencyActive(cur.code)}
                              className="rounded-lg border border-[#F7F4ED]/15 px-2.5 py-1 text-[11px] text-[#F7F4ED] hover:border-[#C6A15B]/45"
                            >
                              {cur.isActive ? 'تعطيل' : 'تفعيل'}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LuxuryCard>

          {/* محاكي ومحرك احتساب العمولة (10% افتراضية + تخصيص لكل فنان) */}
          <LuxuryCard className="p-6 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-[#F7F4ED]/10 pb-4">
              <Calculator className="h-5 w-5 text-[#C6A15B]" />
              <div>
                <h3 className="font-display text-lg font-bold text-[#F7F4ED]">
                  ضبط عمولة المنصة والتخصيص لكل فنان
                </h3>
                <p className="text-xs text-[#929292]">
                  تُحفظ نسبة العمولة المطبقة وقت إنشاء الاتفاقية تلقائياً حتى لا تتغير بأثر رجعي.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="adm-default-comm"
                  className="mb-1.5 block text-xs text-[#E2C98F]"
                >
                  النسبة الافتراضية للمنصة (%)
                </label>
                <input
                  id="adm-default-comm"
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  value={defaultCommission}
                  onChange={(e) =>
                    setDefaultCommission(
                      Math.min(100, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-artist-comm"
                  className="mb-1.5 block text-xs text-[#E2C98F]"
                >
                  نسبة مخصصة لفنان محدد (اختياري %)
                </label>
                <input
                  id="adm-artist-comm"
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  placeholder="اتركه فارغاً لتطبيق النسبة الافتراضية"
                  value={artistCustomCommission}
                  onChange={(e) => setArtistCustomCommission(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-sample-amount"
                  className="mb-1.5 block text-xs text-[#E2C98F]"
                >
                  قيمة الحجز لاختبار الاحتساب ({defaultCurrencyObj.code})
                </label>
                <input
                  id="adm-sample-amount"
                  type="number"
                  min={0}
                  value={sampleAmount}
                  onChange={(e) => setSampleAmount(Number(e.target.value) || 0)}
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#C6A15B]/30 bg-[#101010] p-4 sm:grid-cols-3 text-xs">
              <div>
                <span className="text-[#929292]">النسبة المطبقة فعلياً</span>
                <p className="mt-1 font-display text-lg font-bold text-[#E2C98F]">
                  {breakdown.appliedCommissionPercent}% (
                  {breakdown.commissionSource === 'ARTIST_CUSTOM'
                    ? 'مخصصة للفنان'
                    : 'افتراضية المنصة'}
                  )
                </p>
              </div>
              <div>
                <span className="text-[#929292]">عمولة المنصة</span>
                <p className="mt-1 font-display text-lg font-bold text-[#C6A15B]">
                  {formatMoney(
                    breakdown.platformCommissionAmount,
                    defaultCurrencyObj.code,
                    'ar',
                    currencies
                  )}
                </p>
              </div>
              <div>
                <span className="text-[#929292]">صافي مستحق الفنان / المكتب</span>
                <p className="mt-1 font-display text-lg font-bold text-[#238B65]">
                  {formatMoney(
                    breakdown.netPayableToProvider,
                    defaultCurrencyObj.code,
                    'ar',
                    currencies
                  )}
                </p>
              </div>
            </div>
          </LuxuryCard>
        </div>
      )}

      {activeTab === 'categories' && (
        <LuxuryCard className="p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#F7F4ED]/10 pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F7F4ED]">
                التصنيفات الفنية الأساسية (10 تصنيفات)
              </h2>
              <p className="mt-1 text-xs text-[#929292]">
                يُفعل الإدراج والتعديل والحذف الديناميكي في قاعدة البيانات في المرحلة الثالثة (PHASE 3) دون الحاجة لتعديل الكود.
              </p>
            </div>
            <Layers className="h-5 w-5 text-[#C6A15B]" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FOUNDATIONAL_CATEGORIES.map((cat) => (
              <div
                key={cat.slug}
                className="flex items-center gap-3.5 rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#191919]">
                  <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#F7F4ED]">
                    {cat.nameAr}
                  </p>
                  <p className="text-xs text-[#929292]">{cat.descriptionAr}</p>
                </div>
              </div>
            ))}
          </div>
        </LuxuryCard>
      )}

      {(activeTab === 'artists' ||
        activeTab === 'offices' ||
        activeTab === 'users' ||
        activeTab === 'disputes') && (
        <LuxuryEmptyState
          icon={<BadgeCheck className="h-6 w-6" />}
          title="قسم الإدارة مهيأ للربط بقاعدة البيانات"
          description="لا توجد سجلات وهمية معروضة. سيتم ربط جداول الفنانين والمكاتب والمستخدمين وسندات التحويل والشكاوى فعلياً بقاعدة بيانات PostgreSQL في المراحل (PHASE 2 – PHASE 7)."
        />
      )}
    </PortalShell>
  );
}
