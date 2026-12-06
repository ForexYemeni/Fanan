'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, MapPin, Music2, Search, Wallet } from 'lucide-react';
import { FOUNDATIONAL_CATEGORIES } from '@/lib/constants/categories';
import { YEMEN_AND_REGIONAL_CITIES } from '@/lib/constants/cities';
import { DEFAULT_CURRENCY_CODE, getActiveCurrencies } from '@/lib/currency';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildArtistSearchQueryString } from '@/lib/validators/search';
import { LuxuryButton } from '@/components/ui/Button';
import { LuxuryModal } from '@/components/ui/Modal';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';

interface AdvancedSearchBarProps {
  initialQuery?: string;
  initialCategory?: string;
  initialCity?: string;
  initialDate?: string;
  initialCurrency?: string;
}

export function AdvancedSearchBar({
  initialQuery = '',
  initialCategory = '',
  initialCity = '',
  initialDate = '',
  initialCurrency = DEFAULT_CURRENCY_CODE,
}: AdvancedSearchBarProps) {
  const router = useRouter();
  const { dict } = useLanguage();
  const activeCurrencies = getActiveCurrencies();

  const [q, setQ] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [city, setCity] = useState(initialCity);
  const [date, setDate] = useState(initialDate);
  const [currency, setCurrency] = useState(initialCurrency);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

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
    <>
      <form
        onSubmit={handleSubmit}
        aria-label="محرك البحث المتقدم عن الفنانين والخدمات"
        className="w-full rounded-royal border border-[#C6A15B]/35 bg-[#191919]/95 p-4 shadow-luxury backdrop-blur-md sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
          {/* حقل اسم الفنان */}
          <div className="lg:col-span-3">
            <label
              htmlFor="hero-search-q"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#E2C98F]"
            >
              <Search className="h-3.5 w-3.5 text-[#C6A15B]" />
              {dict.search.artistLabel}
            </label>
            <input
              id="hero-search-q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={dict.search.artistPlaceholder}
              className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED] placeholder:text-[#929292]/75 focus:border-[#C6A15B] focus:outline-none focus:ring-1 focus:ring-[#C6A15B]"
            />
          </div>

          {/* التصنيف الفني */}
          <div className="lg:col-span-3">
            <label
              htmlFor="hero-search-category"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#E2C98F]"
            >
              <Music2 className="h-3.5 w-3.5 text-[#C6A15B]" />
              {dict.search.categoryLabel}
            </label>
            <select
              id="hero-search-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-sm text-[#F7F4ED] focus:border-[#C6A15B] focus:outline-none"
            >
              <option value="">{dict.search.allCategories}</option>
              {FOUNDATIONAL_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.nameAr}
                </option>
              ))}
            </select>
          </div>

          {/* المدينة */}
          <div className="lg:col-span-2">
            <label
              htmlFor="hero-search-city"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#E2C98F]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
              {dict.search.cityLabel}
            </label>
            <select
              id="hero-search-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-sm text-[#F7F4ED] focus:border-[#C6A15B] focus:outline-none"
            >
              <option value="">{dict.search.allCities}</option>
              {YEMEN_AND_REGIONAL_CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nameAr}
                </option>
              ))}
            </select>
          </div>

          {/* التاريخ التفاعلي */}
          <div className="lg:col-span-2">
            <label
              htmlFor="hero-search-date-btn"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#E2C98F]"
            >
              <CalendarDays className="h-3.5 w-3.5 text-[#C6A15B]" />
              {dict.search.dateLabel}
            </label>
            <button
              id="hero-search-date-btn"
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="flex h-11 w-full items-center justify-between rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3 text-xs text-[#F7F4ED] transition hover:border-[#C6A15B]/50"
            >
              <span className={date ? 'text-[#F7F4ED]' : 'text-[#929292]'}>
                {date || dict.search.selectDate}
              </span>
              <CalendarDays className="h-4 w-4 text-[#C6A15B]" />
            </button>
          </div>

          {/* العملة وزر البحث */}
          <div className="flex items-end gap-2 lg:col-span-2">
            <div className="w-24 shrink-0">
              <label
                htmlFor="hero-search-currency"
                className="mb-1.5 flex items-center gap-1 text-xs font-medium text-[#E2C98F]"
              >
                <Wallet className="h-3.5 w-3.5 text-[#C6A15B]" />
                العملة
              </label>
              <select
                id="hero-search-currency"
                aria-label={dict.search.currencyLabel}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-2 text-xs font-semibold text-[#E2C98F] focus:border-[#C6A15B] focus:outline-none"
              >
                {activeCurrencies.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.code} ({cur.symbolAr})
                  </option>
                ))}
              </select>
            </div>
            <LuxuryButton type="submit" variant="gold" className="flex-1 px-4">
              {dict.search.submitButton}
            </LuxuryButton>
          </div>
        </div>
      </form>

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
          <div className="mt-4 flex items-center justify-between border-t border-[#F7F4ED]/10 pt-3 text-xs">
            <span className="text-[#929292]">
              التاريخ المحدد: <strong className="text-[#E2C98F]">{date}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setDate('');
                setIsCalendarOpen(false);
              }}
              className="text-[#B94747] hover:underline"
            >
              إلغاء تحديد التاريخ
            </button>
          </div>
        )}
      </LuxuryModal>
    </>
  );
}
