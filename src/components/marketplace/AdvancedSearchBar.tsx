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
  const [showMoreCategories, setShowMoreCategories] = useState(false);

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
    <div className="space-y-4">
      {/* شريط البحث الأبيض الفاخر المطابق للصورة المرجعية */}
      <form
        onSubmit={handleSubmit}
        aria-label="محرك البحث المتقدم عن الفنانين والخدمات"
        className="w-full rounded-2xl lg:rounded-full border-2 border-[#EAF1FC] bg-[#FFFFFF] p-2 sm:p-2.5 shadow-search transition-all focus-within:border-[#104A9C]/50"
      >
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          {/* أيقونة الموقع + حقل البحث الرئيسي */}
          <div className="flex flex-1 items-center gap-2.5 px-2.5 py-1">
            <MapPin
              className="h-5 w-5 shrink-0 text-[#08265C]"
              aria-hidden="true"
            />
            <span className="h-5 w-px bg-[#EAF1FC]" aria-hidden="true" />
            <label htmlFor="hero-search-q" className="sr-only">
              ابحث عن فنان أو خدمة
            </label>
            <input
              id="hero-search-q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن فنان أو خدمة..."
              className="min-h-[42px] w-full bg-transparent text-sm font-medium text-[#14213D] placeholder:text-[#718096] focus:outline-none"
            />
          </div>

          {/* اختيار المدينة + التاريخ + العملة + زر البحث الأزرق الملكي */}
          <div className="grid grid-cols-2 gap-2 border-t border-[#EAF1FC] pt-2.5 sm:grid-cols-4 lg:flex lg:items-center lg:border-t-0 lg:pt-0">
            {/* اختيار المدينة */}
            <div className="lg:border-s lg:border-[#EAF1FC] lg:ps-3">
              <label htmlFor="hero-search-city" className="sr-only">
                المدينة
              </label>
              <select
                id="hero-search-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="min-h-[42px] w-full rounded-xl bg-[#F7F9FD] lg:bg-transparent px-3 text-xs font-bold text-[#08265C] focus:outline-none cursor-pointer"
              >
                <option value="">كل المدن</option>
                {YEMEN_AND_REGIONAL_CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.nameAr}
                  </option>
                ))}
              </select>
            </div>

            {/* اختيار التاريخ */}
            <div className="lg:border-s lg:border-[#EAF1FC] lg:ps-3">
              <button
                id="hero-search-date-btn"
                type="button"
                onClick={() => setIsCalendarOpen(true)}
                className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl bg-[#F7F9FD] lg:bg-transparent px-3 text-xs font-bold text-[#08265C] transition hover:text-[#104A9C]"
              >
                <span className="truncate">
                  {date || 'اختر التاريخ'}
                </span>
                <CalendarDays className="h-4 w-4 shrink-0 text-[#104A9C]" />
              </button>
            </div>

            {/* اختيار العملة */}
            <div className="lg:border-s lg:border-[#EAF1FC] lg:ps-3">
              <label htmlFor="hero-search-currency" className="sr-only">
                العملة
              </label>
              <div className="flex min-h-[42px] items-center gap-1 rounded-xl bg-[#F7F9FD] lg:bg-transparent px-2.5">
                <Wallet className="h-3.5 w-3.5 shrink-0 text-[#D5AD59]" />
                <select
                  id="hero-search-currency"
                  aria-label="عملة التسعير"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-[#08265C] focus:outline-none cursor-pointer"
                >
                  {activeCurrencies.map((cur) => (
                    <option key={cur.code} value={cur.code}>
                      {cur.code} ({cur.symbolAr})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* زر البحث الكحلي الملكي */}
            <button
              type="submit"
              aria-label="بحث"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl lg:rounded-full bg-[#08265C] px-5 lg:px-6 text-xs font-bold text-[#FFFFFF] shadow-navyCta transition hover:bg-[#104A9C] active:scale-[0.98]"
            >
              <Search className="h-4 w-4" />
              <span className="lg:hidden xl:inline">بحث</span>
            </button>
          </div>
        </div>
      </form>

      {/* شريط كبسولات التصنيفات السريعة أسفل البحث كما في الصورة المرجعية */}
      {showQuickCategories && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {PRIMARY_QUICK_CATEGORIES.map((item) => (
            <Link
              key={item.slug}
              href={`/artists?category=${item.slug}`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#EAF1FC] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold text-[#08265C] shadow-xs transition hover:-translate-y-0.5 hover:border-[#D5AD59] hover:shadow-card"
            >
              <CategoryIcon iconKey={item.iconKey} className="h-4 w-4" />
              <span>{item.labelAr}</span>
            </Link>
          ))}

          {showMoreCategories &&
            EXTRA_QUICK_CATEGORIES.map((item) => (
              <Link
                key={item.slug}
                href={`/artists?category=${item.slug}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D5AD59]/45 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold text-[#08265C] shadow-xs transition hover:bg-[#F7F9FD]"
              >
                <CategoryIcon iconKey={item.iconKey} className="h-4 w-4" />
                <span>{item.labelAr}</span>
              </Link>
            ))}

          <button
            type="button"
            onClick={() => setShowMoreCategories((prev) => !prev)}
            aria-expanded={showMoreCategories}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-1.5 text-xs font-bold text-[#08265C] transition hover:border-[#104A9C]/35 hover:bg-[#EAF1FC]"
          >
            <span>{showMoreCategories ? 'أقل' : 'المزيد'}</span>
            {showMoreCategories ? (
              <ChevronUp className="h-3.5 w-3.5 text-[#104A9C]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-[#104A9C]" />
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
