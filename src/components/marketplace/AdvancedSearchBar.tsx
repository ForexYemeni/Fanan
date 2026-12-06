'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  MapPin,
  Search,
  SlidersHorizontal,
  Wallet,
} from 'lucide-react';
import { YEMEN_AND_REGIONAL_CITIES } from '@/lib/constants/cities';
import { DEFAULT_CURRENCY_CODE, getActiveCurrencies } from '@/lib/currency';
import { buildArtistSearchQueryString } from '@/lib/validators/search';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import { LuxuryModal } from '@/components/ui/Modal';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';

interface AdvancedSearchBarProps {
  initialQuery?: string;
  initialCategory?: string;
  initialCity?: string;
  initialDate?: string;
  initialCurrency?: string;
  showQuickCategories?: boolean;
}

const PRIMARY_QUICK_CATEGORIES = [
  { slug: 'oud', labelAr: 'فنانو العود', iconKey: 'oud' },
  { slug: 'org', labelAr: 'فنانو الأورج', iconKey: 'org' },
  { slug: 'dj', labelAr: 'DJ', iconKey: 'dj' },
  { slug: 'bands', labelAr: 'الفرق الموسيقية', iconKey: 'bands' },
  { slug: 'singing', labelAr: 'المطربون', iconKey: 'singing' },
  { slug: 'photography', labelAr: 'التصوير', iconKey: 'photography' },
  { slug: 'sound', labelAr: 'الصوتيات', iconKey: 'sound' },
] as const;

const EXTRA_QUICK_CATEGORIES = [
  { slug: 'folklore', labelAr: 'الفنون الشعبية', iconKey: 'folklore' },
  { slug: 'lighting', labelAr: 'الإضاءة', iconKey: 'lighting' },
  { slug: 'event-planning', labelAr: 'تنظيم المناسبات', iconKey: 'event-planning' },
] as const;

export function AdvancedSearchBar({
  initialQuery = '',
  initialCategory = '',
  initialCity = '',
  initialDate = '',
  initialCurrency = DEFAULT_CURRENCY_CODE,
  showQuickCategories = true,
}: AdvancedSearchBarProps) {
  const router = useRouter();
  const activeCurrencies = getActiveCurrencies();

  const [q, setQ] = useState(initialQuery);
  const [category] = useState(initialCategory);
  const [city, setCity] = useState(initialCity);
  const [date, setDate] = useState(initialDate);
  const [currency, setCurrency] = useState(initialCurrency);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [showFiltersRow, setShowFiltersRow] = useState(false);
  const [showMoreCategories, setShowMoreCategories] = useState(false);

  const selectedCityObj = YEMEN_AND_REGIONAL_CITIES.find((c) => c.slug === city);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const qs = buildArtistSearchQueryString({
      q,
      category,
      city,
      date,
      currency,
    });
    router.push(`/artists${qs}`);
  };

  return (
    <div className="space-y-3.5">
      {/* شريط البحث الأبيض الدائري الفاخر المطابق تماماً للصورة المرجعية */}
      <form
        onSubmit={handleSubmit}
        aria-label="محرك البحث المتقدم عن الفنانين والخدمات"
        className="space-y-2.5"
      >
        <div className="flex items-center gap-2 rounded-full border border-[#D4E2F9] bg-[#FFFFFF] p-1.5 ps-3.5 shadow-[0_10px_28px_-6px_rgba(8,38,92,0.12)] transition-all focus-within:border-[#104A9C]">
          {/* أيقونة الموقع الزرقاء لفتح/تحديد المدينة والتاريخ */}
          <button
            type="button"
            onClick={() => setShowFiltersRow((prev) => !prev)}
            aria-label="تحديد المدينة والتاريخ والعملة"
            className="inline-flex shrink-0 items-center gap-1 text-[#08265C] hover:text-[#104A9C]"
          >
            <MapPin className="h-5 w-5 fill-[#08265C]/10 text-[#08265C]" />
            {selectedCityObj && (
              <span className="hidden sm:inline text-xs font-bold text-[#08265C]">
                {selectedCityObj.nameAr}
              </span>
            )}
          </button>

          <span className="h-5 w-[1.5px] shrink-0 bg-[#DCE7F9]" aria-hidden="true" />

          {/* حقل البحث النظيف */}
          <input
            id="hero-search-q"
            type="text"
            aria-label="ابحث عن فنان أو خدمة"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن فنان أو خدمة..."
            className="min-w-0 flex-1 bg-transparent py-2 text-xs sm:text-sm font-semibold text-[#14213D] placeholder:text-[#718096] focus:outline-none"
          />

          {/* خيارات المدينة والتاريخ المباشرة على الشاشات المتوسطة والكبيرة */}
          <div className="hidden md:flex items-center gap-2 border-s border-[#EAF1FC] ps-3">
            <select
              id="hero-search-city"
              aria-label="المدينة"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent text-xs font-bold text-[#08265C] focus:outline-none cursor-pointer"
            >
              <option value="">كل المدن</option>
              {YEMEN_AND_REGIONAL_CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nameAr}
                </option>
              ))}
            </select>

            <span className="h-4 w-px bg-[#EAF1FC]" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#08265C] hover:text-[#104A9C] whitespace-nowrap"
            >
              <CalendarDays className="h-4 w-4 text-[#104A9C]" />
              <span>{date || 'اختر التاريخ'}</span>
            </button>

            <span className="h-4 w-px bg-[#EAF1FC]" aria-hidden="true" />

            <select
              id="hero-search-currency"
              aria-label="عملة التسعير"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent text-xs font-bold text-[#08265C] focus:outline-none cursor-pointer"
            >
              {activeCurrencies.map((cur) => (
                <option key={cur.code} value={cur.code}>
                  {cur.code} ({cur.symbolAr})
                </option>
              ))}
            </select>
          </div>

          {/* زر خيارات سريعة للهاتف */}
          <button
            type="button"
            onClick={() => setShowFiltersRow((prev) => !prev)}
            aria-label="خيارات المدينة والتاريخ"
            className="flex md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF4FC] text-[#08265C]"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          {/* زر البحث الكحلي البيضاوي البارز على اليسار كما في الصورة المرجعية */}
          <button
            type="submit"
            aria-label="بحث"
            className="fanan-navy-pill flex h-10 w-14 sm:h-11 sm:w-auto sm:px-6 shrink-0 items-center justify-center gap-2 rounded-full text-xs font-bold text-[#FFFFFF] transition hover:brightness-110 active:scale-[0.98]"
          >
            <Search className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
            <span className="hidden sm:inline">بحث</span>
          </button>
        </div>

        {/* شريط اختيار المدينة والتاريخ والعملة المدمج والأنيق للهاتف عند الحاجة */}
        {showFiltersRow && (
          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#DCE7F9] bg-[#FFFFFF] p-2.5 shadow-card md:hidden">
            <select
              aria-label="اختيار المدينة للجوال"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-9 rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-2 text-[11px] font-bold text-[#08265C] focus:outline-none"
            >
              <option value="">كل المدن</option>
              {YEMEN_AND_REGIONAL_CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nameAr}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-2 text-[11px] font-bold text-[#08265C]"
            >
              <CalendarDays className="h-3.5 w-3.5 text-[#104A9C] shrink-0" />
              <span className="truncate">{date || 'التاريخ'}</span>
            </button>

            <div className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-2">
              <Wallet className="h-3.5 w-3.5 text-[#D5AD59] shrink-0" />
              <select
                aria-label="اختيار العملة للجوال"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-transparent text-[11px] font-bold text-[#08265C] focus:outline-none"
              >
                {activeCurrencies.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.code}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </form>

      {/* كبسولات التصنيفات البيضاء أسفل البحث تماماً كما في الصورة المرجعية */}
      {showQuickCategories && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {PRIMARY_QUICK_CATEGORIES.map((item) => (
            <Link
              key={item.slug}
              href={`/artists?category=${item.slug}`}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full border border-[#DCE7F9] bg-[#FFFFFF] px-3 sm:px-4 text-[11.5px] sm:text-xs font-extrabold text-[#14213D] shadow-[0_4px_12px_-3px_rgba(8,38,92,0.08)] transition hover:-translate-y-0.5 hover:border-[#D5AD59] hover:text-[#08265C]"
            >
              <CategoryIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">{item.labelAr}</span>
            </Link>
          ))}

          {showMoreCategories &&
            EXTRA_QUICK_CATEGORIES.map((item) => (
              <Link
                key={item.slug}
                href={`/artists?category=${item.slug}`}
                className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full border border-[#D5AD59]/55 bg-[#FFFFFF] px-3 sm:px-4 text-[11.5px] sm:text-xs font-extrabold text-[#08265C] shadow-xs transition hover:bg-[#F7F9FD]"
              >
                <CategoryIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">{item.labelAr}</span>
              </Link>
            ))}

          <button
            type="button"
            onClick={() => setShowMoreCategories((prev) => !prev)}
            aria-expanded={showMoreCategories}
            className="inline-flex h-9 sm:h-10 items-center gap-1 rounded-full border border-[#DCE7F9] bg-[#FFFFFF] px-3.5 text-[11.5px] sm:text-xs font-extrabold text-[#14213D] shadow-[0_4px_12px_-3px_rgba(8,38,92,0.08)] transition hover:border-[#104A9C]/40 hover:text-[#08265C]"
          >
            <span>{showMoreCategories ? 'أقل' : 'المزيد'}</span>
            {showMoreCategories ? (
              <ChevronUp className="h-3.5 w-3.5 text-[#08265C]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-[#08265C]" />
            )}
          </button>
        </div>
      )}

      <LuxuryModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        title="اختيار تاريخ المناسبة"
        subtitle="حدد اليوم المطلوب للتحقق من توفر الفنانين والفرق الموسيقية"
        maxWidthClass="max-w-2xl"
      >
        <InteractiveCalendar
          selectedDate={date}
          onSelectDate={(iso) => {
            setDate(iso);
            setIsCalendarOpen(false);
          }}
          compact
        />
        {date && (
          <div className="mt-4 flex items-center justify-between border-t border-[#EAF1FC] pt-3 text-xs">
            <span className="text-[#718096]">
              التاريخ المحدد: <strong className="text-[#08265C]">{date}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setDate('');
                setIsCalendarOpen(false);
              }}
              className="font-bold text-[#D84A55] hover:underline"
            >
              إلغاء تحديد التاريخ
            </button>
          </div>
        )}
      </LuxuryModal>
    </div>
  );
}
