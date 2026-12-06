'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EVENT_TYPES, YEMEN_AND_REGIONAL_CITIES } from '@/lib/constants/cities';
import { LuxuryCard, SectionHeading } from '@/components/ui/Card';
import { LuxuryButton } from '@/components/ui/Button';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';
import { useToast } from '@/components/ui/ToastProvider';
import { cn } from '@/lib/utils/cn';

const WIZARD_STEPS = [
  { num: 1, label: 'اختيار الفنان' },
  { num: 2, label: 'نوع المناسبة' },
  { num: 3, label: 'اختيار التاريخ' },
  { num: 4, label: 'وقت البداية والنهاية' },
  { num: 5, label: 'المدينة والموقع' },
  { num: 6, label: 'تفاصيل المناسبة' },
  { num: 7, label: 'مراجعة الطلب' },
  { num: 8, label: 'إرسال طلب الحجز' },
] as const;

export default function BookingWizardPreviewPage() {
  const { notify } = useToast();
  const [step, setStep] = useState<number>(1);
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0].slug);
  const [eventDate, setEventDate] = useState<string>('');
  const [startTime, setStartTime] = useState<string>('20:00');
  const [endTime, setEndTime] = useState<string>('00:00');
  const [city, setCity] = useState<string>(YEMEN_AND_REGIONAL_CITIES[0].slug);
  const [address, setAddress] = useState<string>('');
  const [mapsUrl, setMapsUrl] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('150');
  const [notes, setNotes] = useState<string>('');

  const selectedEventObj = EVENT_TYPES.find((e) => e.slug === eventType);
  const selectedCityObj = YEMEN_AND_REGIONAL_CITIES.find((c) => c.slug === city);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <SectionHeading
        eyebrow="نظام الحجز المتكامل"
        title="معالج طلب الحجز الاحترافي (8 خطوات)"
        description="تجهيز كامل لرحلة الحجز مع التحقق من التوفر والتوقيت والموقع؛ يُربط الإرسال الفعلي بقاعدة البيانات والجلسات المحمية في المراحل 2–4."
      />

      {/* شريط الخطوات الثماني */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {WIZARD_STEPS.map((item) => {
          const isCurrent = step === item.num;
          const isDone = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={cn(
                'flex flex-col items-start rounded-xl border p-3 text-start transition',
                isCurrent
                  ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#F7F4ED]'
                  : isDone
                  ? 'border-[#238B65]/45 bg-[#191919] text-[#F7F4ED]'
                  : 'border-[#F7F4ED]/10 bg-[#191919] text-[#929292]'
              )}
            >
              <span className="text-[11px] font-bold text-[#C6A15B]">
                خطوة 0{item.num}
              </span>
              <span className="mt-1 text-xs font-medium leading-snug">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* محتوى الخطوة النشطة */}
      <LuxuryCard goldBorder className="p-6 sm:p-8 space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة الأولى: اختيار الفنان الموثّق
            </h3>
            <p className="text-sm text-[#929292]">
              يتم تحديد الفنان المراد حجزه من دليل الفنانين الموثّقين. لا توجد ملفات وهمية مدرجة حالياً قبل ربط قاعدة البيانات.
            </p>
            <div className="rounded-xl border border-dashed border-[#C6A15B]/35 bg-[#101010] p-5 text-xs text-[#929292] flex flex-wrap items-center justify-between gap-3">
              <span>بإمكانك استعراض خطوات المعالج الثماني الآن أو الانتقال لدليل الفنانين.</span>
              <Link
                href="/artists"
                className="rounded-lg border border-[#C6A15B]/55 px-3.5 py-2 font-semibold text-[#E2C98F]"
              >
                فتح دليل الفنانين
              </Link>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة الثانية: اختيار نوع المناسبة
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EVENT_TYPES.map((ev) => (
                <button
                  key={ev.slug}
                  type="button"
                  onClick={() => setEventType(ev.slug)}
                  className={cn(
                    'flex items-center justify-between rounded-xl border p-4 text-start transition',
                    eventType === ev.slug
                      ? 'border-[#C6A15B] bg-[#C6A15B]/15'
                      : 'border-[#F7F4ED]/10 bg-[#101010] hover:border-[#C6A15B]/40'
                  )}
                >
                  <div>
                    <p className="font-display text-sm font-bold text-[#F7F4ED]">
                      {ev.nameAr}
                    </p>
                    <p className="mt-0.5 text-xs text-[#929292]">
                      المدة المعتادة: {ev.typicalHours} ساعات
                    </p>
                  </div>
                  {eventType === ev.slug && (
                    <CheckCircle2 className="h-5 w-5 text-[#C6A15B]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة الثالثة: اختيار التاريخ من التقويم التفاعلي
            </h3>
            <InteractiveCalendar
              selectedDate={eventDate}
              onSelectDate={(iso) => setEventDate(iso)}
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة الرابعة: اختيار وقت البداية والنهاية
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wiz-start" className="mb-1.5 block text-xs text-[#E2C98F]">
                  وقت بداية العرض
                </label>
                <input
                  id="wiz-start"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>
              <div>
                <label htmlFor="wiz-end" className="mb-1.5 block text-xs text-[#E2C98F]">
                  وقت نهاية العرض
                </label>
                <input
                  id="wiz-end"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#929292]">
              <Clock className="h-4 w-4 text-[#C6A15B]" />
              يتم التحقق تلقائياً من عدم تداخل الفترة الزمنية مع أي حجز مؤكد أو مبدئي آخر للفنان.
            </p>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة الخامسة: اختيار المدينة والموقع
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wiz-city" className="mb-1.5 block text-xs text-[#E2C98F]">
                  المدينة
                </label>
                <select
                  id="wiz-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                >
                  {YEMEN_AND_REGIONAL_CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.nameAr}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="wiz-address" className="mb-1.5 block text-xs text-[#E2C98F]">
                  اسم القاعة أو العنوان التفصيلي
                </label>
                <input
                  id="wiz-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="مثال: قاعة المؤتمرات الكبرى - حدة"
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="wiz-maps" className="mb-1.5 block text-xs text-[#E2C98F]">
                رابط موقع Google Maps
              </label>
              <div className="relative">
                <input
                  id="wiz-maps"
                  type="url"
                  dir="ltr"
                  value={mapsUrl}
                  onChange={(e) => setMapsUrl(e.target.value)}
                  placeholder="https://maps.google.com/..."
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
                <MapPin className="pointer-events-none absolute top-3.5 end-3.5 h-4 w-4 text-[#C6A15B]" />
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة السادسة: تفاصيل المناسبة والخدمات الإضافية
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wiz-guests" className="mb-1.5 block text-xs text-[#E2C98F]">
                  عدد الحضور التقريبي
                </label>
                <input
                  id="wiz-guests"
                  type="number"
                  min={1}
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] px-3.5 text-sm text-[#F7F4ED]"
                />
              </div>
              <div className="rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-3.5 text-xs text-[#929292]">
                تظهر هنا قائمة الخدمات الإضافية المسعّرة الخاصة بالفنان المختار (مثل هندسة الصوت، الإضاءة، أو عازفين مرافقين).
              </div>
            </div>
            <div>
              <label htmlFor="wiz-notes" className="mb-1.5 block text-xs text-[#E2C98F]">
                ملاحظات وتفاصيل إضافية للفنان أو المكتب
              </label>
              <textarea
                id="wiz-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أضف أي متطلبات فنية خاصة بالمناسبة..."
                className="w-full rounded-xl border border-[#F7F4ED]/12 bg-[#101010] p-3.5 text-sm text-[#F7F4ED]"
              />
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة السابعة: مراجعة تفاصيل الطلب
            </h3>
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-5 text-xs sm:grid-cols-2">
              <div>
                <span className="text-[#929292]">نوع المناسبة:</span>{' '}
                <strong className="text-[#F7F4ED]">{selectedEventObj?.nameAr}</strong>
              </div>
              <div>
                <span className="text-[#929292]">التاريخ المختار:</span>{' '}
                <strong className="text-[#E2C98F]">{eventDate || 'لم يُحدد بعد'}</strong>
              </div>
              <div>
                <span className="text-[#929292]">الفترة الزمنية:</span>{' '}
                <strong className="text-[#F7F4ED]" dir="ltr">
                  {startTime} - {endTime}
                </strong>
              </div>
              <div>
                <span className="text-[#929292]">المدينة:</span>{' '}
                <strong className="text-[#F7F4ED]">{selectedCityObj?.nameAr}</strong>
              </div>
              <div>
                <span className="text-[#929292]">العنوان:</span>{' '}
                <strong className="text-[#F7F4ED]">{address || '—'}</strong>
              </div>
              <div>
                <span className="text-[#929292]">عدد الحضور التقريبي:</span>{' '}
                <strong className="text-[#F7F4ED]">{guestCount}</strong>
              </div>
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              الخطوة الثامنة: إرسال طلب الحجز وتفعيل المهلة المبدئية
            </h3>
            <div className="flex items-start gap-3 rounded-xl border border-[#C6A15B]/40 bg-[#101010] p-4 text-xs leading-relaxed text-[#F7F4ED]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
              <div>
                <p className="font-semibold text-[#E2C98F]">
                  حالة المرحلة الحالية (PHASE 1 — التصميم والهيكلة الأساسية)
                </p>
                <p className="mt-1 text-[#929292]">
                  سيتم تفعيل الحفظ الفعلي في قاعدة بيانات PostgreSQL وإنشاء الحجز المبدئي المحمي بـ `EXCLUDE USING gist` في المراحل (PHASE 2 – PHASE 4) فور تسجيل دخول العميل واختيار فنان موثّق.
                </p>
              </div>
            </div>
            <LuxuryButton
              variant="gold"
              leftIcon={<Sparkles className="h-4 w-4" />}
              onClick={() =>
                notify({
                  tone: 'info',
                  title: 'معاينة المعالج مكتملة',
                  description:
                    'يتم تفعيل إرسال الطلب الفعلي وحجز التاريخ المبدئي فور تفعيل المصادقة وقاعدة البيانات في المراحل القادمة.',
                })
              }
            >
              معاينة إشعار الإرسال
            </LuxuryButton>
          </div>
        )}

        {/* أزرار التنقل بين الخطوات */}
        <div className="flex items-center justify-between border-t border-[#F7F4ED]/10 pt-5">
          <LuxuryButton
            variant="surface"
            size="sm"
            disabled={step === 1}
            leftIcon={<ChevronRight className="h-4 w-4" />}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
          >
            الخطوة السابقة
          </LuxuryButton>

          <span className="text-xs text-[#929292]">
            الخطوة {step} من {WIZARD_STEPS.length}
          </span>

          <LuxuryButton
            variant="outline-gold"
            size="sm"
            disabled={step === WIZARD_STEPS.length}
            rightIcon={<ChevronLeft className="h-4 w-4" />}
            onClick={() => setStep((s) => Math.min(WIZARD_STEPS.length, s + 1))}
          >
            الخطوة التالية
          </LuxuryButton>
        </div>
      </LuxuryCard>
    </div>
  );
}
