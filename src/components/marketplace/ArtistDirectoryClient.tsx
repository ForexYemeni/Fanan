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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const applyFilters = (next: ArtistSearchFilters) => {
    setFilters(next);
    setMobileFiltersOpen(false);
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
    <div className="space-y-8 pb-16">
      {/* شريط علوي ملكي أزرق وذهبي لصفحة الفنانين */}
      <div className="border-b border-[#EAF1FC] bg-gradient-to-l from-[#08265C] via-[#104A9C] to-[#061B42] text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5AD59]/50 bg-[#FFFFFF]/10 px-3 py-1 text-xs font-bold text-[#F0D99E]">
                الدليل الاحترافي الموثّق
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFFFFF]">
                استكشاف الفنانين والخدمات الفنية
              </h1>
              <p className="max-w-2xl text-xs sm:text-sm text-[#EAF1FC]/85">
                ابحث بدقة حسب نوع الفن، المدينة، التاريخ، الميزانية بالريال اليمني والعملات المعتمدة، التقييم، ومدة العرض.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((p) => !p)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#EAF1FC]/25 bg-[#FFFFFF]/10 px-3.5 text-xs font-bold text-[#FFFFFF] lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#F0D99E]" />
                <span>{mobileFiltersOpen ? 'إخفاء الفلاتر' : 'تصفية البحث'}</span>
              </button>

              <div className="flex items-center gap-2 rounded-xl bg-[#FFFFFF] px-3 py-1.5 shadow-sm">
                <label
                  htmlFor="directory-sort"
                  className="text-xs font-bold text-[#718096]"
                >
                  ترتيب:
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
                  className="bg-transparent text-xs font-bold text-[#08265C] focus:outline-none cursor-pointer"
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
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* لوحة الفلاتر البيضاء الفاخرة (8 معايير) */}
          <aside
            className={`lg:col-span-4 xl:col-span-3 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <LuxuryCard className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#EAF1FC] pb-3">
                <span className="inline-flex items-center gap-2 font-display text-sm font-extrabold text-[#08265C]">
                  <SlidersHorizontal className="h-4 w-4 text-[#104A9C]" />
                  تصفية النتائج المتقدمة
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#104A9C] hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" />
                    مسح الكل
                  </button>
                )}
              </div>

              {/* 1. الفنان */}
              <div>
                <label
                  htmlFor="filter-q"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  اسم الفنان أو الفرقة
                </label>
                <div className="relative">
                  <input
                    id="filter-q"
                    type="text"
                    value={filters.q}
                    onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                    placeholder="مثال: عازف عود..."
                    className="min-h-[42px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] ps-3.5 pe-9 text-xs text-[#14213D] focus:border-[#104A9C] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                  <Search className="pointer-events-none absolute top-3 end-3 h-4 w-4 text-[#718096]" />
                </div>
              </div>

              {/* 2. نوع الفن */}
              <div>
                <label
                  htmlFor="filter-category"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  نوع الفن / التصنيف
                </label>
                <select
                  id="filter-category"
                  value={filters.category}
                  onChange={(e) =>
                    setFilters({ ...filters, category: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3 text-xs font-medium text-[#14213D] focus:border-[#104A9C] focus:bg-[#FFFFFF] focus:outline-none"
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
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  المدينة
                </label>
                <select
                  id="filter-city"
                  value={filters.city}
                  onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3 text-xs font-medium text-[#14213D] focus:border-[#104A9C] focus:bg-[#FFFFFF] focus:outline-none"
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
                <label className="mb-1.5 block text-xs font-bold text-[#14213D]">
                  تاريخ المناسبة
                </label>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(true)}
                  className="flex min-h-[42px] w-full items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3 text-xs font-medium text-[#08265C] hover:border-[#104A9C]/45"
                >
                  <span>{filters.date || 'اختر اليوم من التقويم'}</span>
                  <CalendarDays className="h-4 w-4 text-[#104A9C]" />
                </button>
              </div>

              {/* 5. العملة ونطاق السعر */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="filter-currency"
                    className="text-xs font-bold text-[#14213D]"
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
                    className="rounded-lg border border-[#EAF1FC] bg-[#EAF1FC]/60 px-2 py-1 text-[11px] font-bold text-[#08265C]"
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
                    className="min-h-[42px] rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3 text-xs text-[#14213D]"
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
                    className="min-h-[42px] rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3 text-xs text-[#14213D]"
                  />
                </div>
              </div>

              {/* 6. التقييم + 7. مدة العرض */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor="filter-rating"
                    className="mb-1.5 block text-xs font-bold text-[#14213D]"
                  >
                    التقييم الأدنى
                  </label>
                  <select
                    id="filter-rating"
                    value={filters.minRating ?? ''}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        minRating: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-2 text-xs text-[#14213D]"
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
                    className="mb-1.5 block text-xs font-bold text-[#14213D]"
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
                    className="min-h-[42px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-2 text-xs text-[#14213D]"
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
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-3 text-xs font-semibold text-[#14213D]">
                <input
                  type="checkbox"
                  checked={filters.availableOnly}
                  onChange={(e) =>
                    setFilters({ ...filters, availableOnly: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#08265C]"
                />
                <span>إظهار المتاحين للحجز المباشر فقط</span>
              </label>

              <LuxuryButton
                variant="navy"
                className="w-full"
                leftIcon={<Filter className="h-4 w-4" />}
                onClick={() => applyFilters(filters)}
              >
                تطبيق الفلاتر
              </LuxuryButton>
            </LuxuryCard>
          </aside>

          {/* نتائج الفنانين */}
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
                        variant="outline-navy"
                        size="sm"
                        pill
                        onClick={resetFilters}
                      >
                        إعادة ضبط معايير البحث
                      </LuxuryButton>
                    )}
                    <Link
                      href="/register?role=ARTIST"
                      className="inline-flex min-h-[40px] items-center rounded-full bg-gold-cta px-5 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E]"
                    >
                      تسجيل حساب فنان أو مكتب
                    </Link>
                  </div>
                }
              />
            )}
          </section>
        </div>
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
