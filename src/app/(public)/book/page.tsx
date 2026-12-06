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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-8">
      <SectionHeading
        eyebrow="نظام الحجز المتكامل"
        title="معالج طلب الحجز الاحترافي (8 خطوات)"
        description="تجهيز كامل لرحلة الحجز مع التحقق من التوفر والتوقيت والموقع؛ يُربط الإرسال الفعلي بقاعدة البيانات والجلسات المحمية في المراحل 2–4."
      />

      {/* شريط الخطوات الثماني المتجاوب مع الهاتف */}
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
                'flex flex-col items-start rounded-xl border p-3 text-start transition shadow-xs',
                isCurrent
                  ? 'border-[#08265C] bg-[#08265C] text-[#FFFFFF]'
                  : isDone
                  ? 'border-[#168B68]/40 bg-[#FFFFFF] text-[#08265C]'
                  : 'border-[#EAF1FC] bg-[#FFFFFF] text-[#718096] hover:border-[#104A9C]/35'
              )}
            >
              <span
                className={cn(
                  'text-[11px] font-bold',
                  isCurrent
                    ? 'text-[#F0D99E]'
                    : isDone
                    ? 'text-[#168B68]'
                    : 'text-[#104A9C]'
                )}
              >
                خطوة 0{item.num}
              </span>
              <span className="mt-1 text-xs font-bold leading-snug">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* بطاقة محتوى الخطوة */}
      <LuxuryCard goldBorder className="p-5 sm:p-8 space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
              الخطوة الأولى: اختيار الفنان الموثّق
            </h3>
            <p className="text-sm text-[#718096]">
              يتم تحديد الفنان المراد حجزه من دليل الفنانين الموثّقين. لا توجد ملفات وهمية مدرجة حالياً قبل ربط قاعدة البيانات.
            </p>
            <div className="rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-5 text-xs text-[#718096] flex flex-wrap items-center justify-between gap-3">
              <span>بإمكانك استعراض خطوات المعالج الثماني الآن أو الانتقال لدليل الفنانين.</span>
              <Link
                href="/artists"
                className="inline-flex min-h-[38px] items-center rounded-full bg-[#08265C] px-4 font-bold text-[#FFFFFF]"
              >
                فتح دليل الفنانين
              </Link>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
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
                      ? 'border-[#08265C] bg-[#EAF1FC]/75 ring-1 ring-[#08265C]'
                      : 'border-[#EAF1FC] bg-[#F7F9FD] hover:border-[#104A9C]/40'
                  )}
                >
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#08265C]">
                      {ev.nameAr}
                    </p>
                    <p className="mt-0.5 text-xs text-[#718096]">
                      المدة المعتادة: {ev.typicalHours} ساعات
                    </p>
                  </div>
                  {eventType === ev.slug && (
                    <CheckCircle2 className="h-5 w-5 text-[#08265C]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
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
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
              الخطوة الرابعة: اختيار وقت البداية والنهاية
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wiz-start"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  وقت بداية العرض
                </label>
                <input
                  id="wiz-start"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-sm text-[#14213D]"
                />
              </div>
              <div>
                <label
                  htmlFor="wiz-end"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  وقت نهاية العرض
                </label>
                <input
                  id="wiz-end"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-sm text-[#14213D]"
                />
              </div>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#718096]">
              <Clock className="h-4 w-4 text-[#104A9C]" />
              يتم التحقق تلقائياً من عدم تداخل الفترة الزمنية مع أي حجز مؤكد أو مبدئي آخر للفنان.
            </p>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
              الخطوة الخامسة: اختيار المدينة والموقع
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wiz-city"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  المدينة
                </label>
                <select
                  id="wiz-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-sm text-[#14213D]"
                >
                  {YEMEN_AND_REGIONAL_CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.nameAr}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="wiz-address"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  اسم القاعة أو العنوان التفصيلي
                </label>
                <input
                  id="wiz-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="مثال: قاعة المؤتمرات الكبرى - حدة"
                  className="min-h-[44px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-sm text-[#14213D]"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="wiz-maps"
                className="mb-1.5 block text-xs font-bold text-[#14213D]"
              >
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
                  className="min-h-[44px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-sm text-[#14213D]"
                />
                <MapPin className="pointer-events-none absolute top-3.5 end-3.5 h-4 w-4 text-[#104A9C]" />
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
              الخطوة السادسة: تفاصيل المناسبة والخدمات الإضافية
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wiz-guests"
                  className="mb-1.5 block text-xs font-bold text-[#14213D]"
                >
                  عدد الحضور التقريبي
                </label>
                <input
                  id="wiz-guests"
                  type="number"
                  min={1}
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-3.5 text-sm text-[#14213D]"
                />
              </div>
              <div className="rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-3.5 text-xs text-[#718096]">
                تظهر هنا قائمة الخدمات الإضافية المسعّرة الخاصة بالفنان المختار (مثل هندسة الصوت، الإضاءة، أو عازفين مرافقين).
              </div>
            </div>
            <div>
              <label
                htmlFor="wiz-notes"
                className="mb-1.5 block text-xs font-bold text-[#14213D]"
              >
                ملاحظات وتفاصيل إضافية للفنان أو المكتب
              </label>
              <textarea
                id="wiz-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أضف أي متطلبات فنية خاصة بالمناسبة..."
                className="w-full rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-3.5 text-sm text-[#14213D]"
              />
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
              الخطوة السابعة: مراجعة تفاصيل الطلب
            </h3>
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-5 text-xs sm:grid-cols-2">
              <div>
                <span className="text-[#718096]">نوع المناسبة:</span>{' '}
                <strong className="text-[#08265C]">{selectedEventObj?.nameAr}</strong>
              </div>
              <div>
                <span className="text-[#718096]">التاريخ المختار:</span>{' '}
                <strong className="text-[#104A9C]">{eventDate || 'لم يُحدد بعد'}</strong>
              </div>
              <div>
                <span className="text-[#718096]">الفترة الزمنية:</span>{' '}
                <strong className="text-[#08265C]" dir="ltr">
                  {startTime} - {endTime}
                </strong>
              </div>
              <div>
                <span className="text-[#718096]">المدينة:</span>{' '}
                <strong className="text-[#08265C]">{selectedCityObj?.nameAr}</strong>
              </div>
              <div>
                <span className="text-[#718096]">العنوان:</span>{' '}
                <strong className="text-[#08265C]">{address || '—'}</strong>
              </div>
              <div>
                <span className="text-[#718096]">عدد الحضور التقريبي:</span>{' '}
                <strong className="text-[#08265C]">{guestCount}</strong>
              </div>
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl font-extrabold text-[#08265C]">
              الخطوة الثامنة: إرسال طلب الحجز وتفعيل المهلة المبدئية
            </h3>
            <div className="flex items-start gap-3 rounded-xl border border-[#104A9C]/25 bg-[#EAF1FC]/60 p-4 text-xs leading-relaxed text-[#14213D]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#08265C]" />
              <div>
                <p className="font-bold text-[#08265C]">
                  حالة المرحلة الحالية (PHASE 1 — التصميم والهيكلة الأساسية)
                </p>
                <p className="mt-1 text-[#718096]">
                  سيتم تفعيل الحفظ الفعلي في قاعدة بيانات PostgreSQL وإنشاء الحجز المبدئي المحمي بـ `EXCLUDE USING gist` في المراحل (PHASE 2 – PHASE 4) فور تسجيل دخول العميل واختيار فنان موثّق.
                </p>
              </div>
            </div>
            <LuxuryButton
              variant="gold"
              pill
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
        <div className="flex items-center justify-between border-t border-[#EAF1FC] pt-5">
          <LuxuryButton
            variant="surface"
            size="sm"
            disabled={step === 1}
            leftIcon={<ChevronRight className="h-4 w-4" />}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
          >
            الخطوة السابقة
          </LuxuryButton>

          <span className="text-xs font-bold text-[#718096]">
            الخطوة {step} من {WIZARD_STEPS.length}
          </span>

          <LuxuryButton
            variant="navy"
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
