'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { FOUNDATIONAL_CATEGORIES } from '@/lib/constants/categories';
import { YEMEN_AND_REGIONAL_CITIES } from '@/lib/constants/cities';
import { DEFAULT_CURRENCY_CODE, getActiveCurrencies } from '@/lib/currency';
import {
  buildArtistSearchQueryString,
  type ArtistSearchFilters,
} from '@/lib/validators/search';
import type { PublicArtistSummary } from '@/server/services/marketplace-preview.service';
import { ArtistCard } from '@/components/marketplace/ArtistCard';
import { LuxuryButton } from '@/components/ui/Button';
import { LuxuryCard } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';
import { LuxuryModal } from '@/components/ui/Modal';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';

interface ArtistDirectoryClientProps {
  initialFilters: ArtistSearchFilters;
  artists: PublicArtistSummary[];
}

export function ArtistDirectoryClient({
  initialFilters,
  artists,
}: ArtistDirectoryClientProps) {
  const router = useRouter();
  const activeCurrencies = getActiveCurrencies();

  const [filters, setFilters] = useState<ArtistSearchFilters>(initialFilters);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const applyFilters = (next: ArtistSearchFilters) => {
    setFilters(next);
    const qs = buildArtistSearchQueryString(next);
    router.push(`/artists${qs}`);
  };

  const resetFilters = () => {
    const clean: ArtistSearchFilters = {
      q: '',
      category: '',
      city: '',
      date: '',
      currency: DEFAULT_CURRENCY_CODE,
      minPrice: undefined,
      maxPrice: undefined,
      minRating: undefined,
      durationHours: undefined,
      availableOnly: false,
      sortBy: 'featured',
    };
    applyFilters(clean);
  };

  const hasActiveFilters = Boolean(
    filters.q ||
      filters.category ||
      filters.city ||
      filters.date ||
      filters.minPrice ||
      filters.maxPrice ||
      filters.minRating ||
      filters.durationHours ||
      filters.availableOnly
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* رأس الصفحة */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#C6A15B]/20 pb-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-semibold text-[#C6A15B]">
            الدليل الاحترافي الموثّق
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#F7F4ED]">
            استكشاف الفنانين والخدمات الفنية
          </h1>
          <p className="mt-1.5 text-sm text-[#929292]">
            ابحث بدقة حسب نوع الفن، المدينة، التاريخ، الميزانية بالريال اليمني أو العملات المعتمدة، التقييم، ومدة العرض.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="directory-sort" className="text-xs text-[#929292]">
            ترتيب حسب:
          </label>
          <select
            id="directory-sort"
            value={filters.sortBy}
            onChange={(e) =>
              applyFilters({
                ...filters,
                sortBy: e.target.value as ArtistSearchFilters['sortBy'],
              })
            }
            className="h-10 rounded-xl border border-[#F7F4ED]/12 bg-[#191919] px-3 text-xs font-medium text-[#E2C98F] focus:border-[#C6A15B] focus:outline-none"
          >
            <option value="featured">المميزون أولاً</option>
            <option value="most_requested">الأكثر طلباً</option>
            <option value="nearest_available">المتاحون في أقرب موعد</option>
            <option value="newest">أحدث المنضمين</option>
            <option value="price_asc">السعر: من الأقل للأعلى</option>
            <option value="rating_desc">الأعلى تقييماً</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* لوحة الفلاتر المتقدمة (8 معايير) */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <LuxuryCard className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F7F4ED]/10 pb-3">
              <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#F7F4ED]">
                <SlidersHorizontal className="h-4 w-4 text-[#C6A15B]" />
                تصفية النتائج المتقدمة
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#E2C98F] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  مسح الكل
                </button>
              )}
            </div>

            {/* 1. الفنان */}
            <div>
              <label htmlFor="filter-q" className="mb-1 block text-xs text-[#929292]">
                اسم الفنان أو الفرقة
              </label>
              <div className="relative">
                <input
                  id="filter-q"
                  type="text"
                  value={filters.q}
                  onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                  placeholder="مثال: عازف عود..."
                  className="h-10 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] ps-3 pe-9 text-xs text-[#F7F4ED] focus:border-[#C6A15B] focus:outline-none"
                />
                <Search className="pointer-events-none absolute top-3 end-3 h-4 w-4 text-[#929292]" />
              </div>
            </div>

            {/* 2. نوع الفن */}
            <div>
              <label
                htmlFor="filter-category"
                className="mb-1 block text-xs text-[#929292]"
              >
                نوع الفن / التصنيف
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
                className="h-10 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-xs text-[#F7F4ED] focus:border-[#C6A15B] focus:outline-none"
              >
                <option value="">جميع التصنيفات</option>
                {FOUNDATIONAL_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.nameAr}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. المدينة */}
            <div>
              <label
                htmlFor="filter-city"
                className="mb-1 block text-xs text-[#929292]"
              >
                المدينة
              </label>
              <select
                id="filter-city"
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-xs text-[#F7F4ED] focus:border-[#C6A15B] focus:outline-none"
              >
                <option value="">جميع المدن</option>
                {YEMEN_AND_REGIONAL_CITIES.map((city) => (
                  <option key={city.slug} value={city.slug}>
                    {city.nameAr}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. التاريخ التفاعلي */}
            <div>
              <label className="mb-1 block text-xs text-[#929292]">
                تاريخ المناسبة
              </label>
              <button
                type="button"
                onClick={() => setCalendarOpen(true)}
                className="flex h-10 w-full items-center justify-between rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-xs text-[#F7F4ED] hover:border-[#C6A15B]/50"
              >
                <span>{filters.date || 'اختر اليوم من التقويم'}</span>
                <CalendarDays className="h-4 w-4 text-[#C6A15B]" />
              </button>
            </div>

            {/* 5. العملة ونطاق السعر */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="filter-currency"
                  className="text-xs text-[#929292]"
                >
                  نطاق السعر والعملة
                </label>
                <select
                  id="filter-currency"
                  aria-label="عملة البحث"
                  value={filters.currency}
                  onChange={(e) =>
                    setFilters({ ...filters, currency: e.target.value })
                  }
                  className="rounded-lg border border-[#F7F4ED]/12 bg-[#101010] px-2 py-1 text-[11px] font-semibold text-[#E2C98F]"
                >
                  {activeCurrencies.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} ({c.symbolAr})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  aria-label="الحد الأدنى للسعر"
                  placeholder="من"
                  value={filters.minPrice ?? ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minPrice: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="h-10 rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-xs text-[#F7F4ED]"
                />
                <input
                  type="number"
                  min={0}
                  aria-label="الحد الأقصى للسعر"
                  placeholder="إلى"
                  value={filters.maxPrice ?? ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxPrice: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="h-10 rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-xs text-[#F7F4ED]"
                />
              </div>
            </div>

            {/* 6. التقييم + 7. مدة العرض */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="filter-rating"
                  className="mb-1 block text-xs text-[#929292]"
                >
                  الحد الأدنى للتقييم
                </label>
                <select
                  id="filter-rating"
                  value={filters.minRating ?? ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minRating: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="h-10 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-2 text-xs text-[#F7F4ED]"
                >
                  <option value="">الكل</option>
                  <option value="4.5">4.5+ نجوم</option>
                  <option value="4">4.0+ نجوم</option>
                  <option value="3.5">3.5+ نجوم</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-duration"
                  className="mb-1 block text-xs text-[#929292]"
                >
                  مدة العرض
                </label>
                <select
                  id="filter-duration"
                  value={filters.durationHours ?? ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      durationHours: e.target.value
                        ? Number(e.target.value)
                        : undefined,
                    })
                  }
                  className="h-10 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-2 text-xs text-[#F7F4ED]"
                >
                  <option value="">أي مدة</option>
                  <option value="2">ساعتان</option>
                  <option value="4">4 ساعات</option>
                  <option value="6">6 ساعات</option>
                  <option value="8">يوم كامل</option>
                </select>
              </div>
            </div>

            {/* 8. المتاحون فقط */}
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-3 text-xs text-[#F7F4ED]">
              <input
                type="checkbox"
                checked={filters.availableOnly}
                onChange={(e) =>
                  setFilters({ ...filters, availableOnly: e.target.checked })
                }
                className="h-4 w-4 accent-[#C6A15B]"
              />
              <span>إظهار المتاحين للحجز المباشر فقط</span>
            </label>

            <LuxuryButton
              variant="gold"
              className="w-full"
              leftIcon={<Filter className="h-4 w-4" />}
              onClick={() => applyFilters(filters)}
            >
              تطبيق الفلاتر
            </LuxuryButton>
          </LuxuryCard>
        </aside>

        {/* شبكة النتائج */}
        <section className="lg:col-span-8 xl:col-span-9 space-y-5">
          {artists.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {artists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          ) : (
            <LuxuryEmptyState
              icon={<Sparkles className="h-6 w-6" />}
              title="لا توجد ملفات فنانين منشورة تطابق معايير البحث الحالية"
              description="لا تعرض منصة فنّان أي حسابات تجريبية أو وهمية. ستظهر هنا الملفات الموثّقة للفنانين والمكاتب الفنية فور تسجيلها واعتمادها في قاعدة البيانات."
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  {hasActiveFilters && (
                    <LuxuryButton
                      variant="outline-gold"
                      size="sm"
                      onClick={resetFilters}
                    >
                      إعادة ضبط معايير البحث
                    </LuxuryButton>
                  )}
                  <Link
                    href="/register?role=ARTIST"
                    className="inline-flex h-9 items-center rounded-lg bg-[#C6A15B] px-4 text-xs font-bold text-[#101010]"
                  >
                    تسجيل حساب فنان أو مكتب
                  </Link>
                </div>
              }
            />
          )}
        </section>
      </div>

      <LuxuryModal
        isOpen={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        title="تحديد تاريخ المناسبة"
        subtitle="اختر التاريخ للتحقق من توفر الفنانين في ذلك اليوم"
        maxWidthClass="max-w-2xl"
      >
        <InteractiveCalendar
          selectedDate={filters.date}
          onSelectDate={(iso) => {
            setFilters({ ...filters, date: iso });
            setCalendarOpen(false);
          }}
          compact
        />
      </LuxuryModal>
    </div>
  );
}
