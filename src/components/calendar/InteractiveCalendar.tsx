'use client';

import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import {
  CALENDAR_STATUS_META,
  type CalendarStatus,
} from '@/lib/constants/design-tokens';
import { cn } from '@/lib/utils/cn';

export type CalendarViewMode = 'month' | 'week' | 'day';

export interface CalendarSlotEntry {
  dateIso: string; // YYYY-MM-DD
  startTime?: string; // HH:mm
  endTime?: string; // HH:mm
  status: CalendarStatus;
  publicNoteAr?: string;
}

interface InteractiveCalendarProps {
  selectedDate?: string;
  onSelectDate?: (dateIso: string) => void;
  slots?: CalendarSlotEntry[];
  initialView?: CalendarViewMode;
  compact?: boolean;
  allowModeSwitch?: boolean;
}

const ARABIC_WEEKDAYS = [
  'السبت',
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
] as const;

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
] as const;

const DAILY_HOURS = [
  '14:00 - 16:00',
  '16:00 - 18:00',
  '18:00 - 20:00',
  '20:00 - 22:00',
  '22:00 - 00:00',
  '00:00 - 02:00',
];

function toIsoDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseIsoDate(iso?: string): Date {
  if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date();
}

// تحويل فهرس يوم الأسبوع في JS (0=الأحد..6=السبت) إلى ترتيب يبدأ بالسبت (0=السبت..6=الجمعة)
function toSaturdayFirstIndex(jsDay: number): number {
  return (jsDay + 1) % 7;
}

export function InteractiveCalendar({
  selectedDate,
  onSelectDate,
  slots = [],
  initialView = 'month',
  compact = false,
  allowModeSwitch = true,
}: InteractiveCalendarProps) {
  const [viewMode, setViewMode] = useState<CalendarViewMode>(initialView);
  const [cursorDate, setCursorDate] = useState<Date>(() =>
    parseIsoDate(selectedDate)
  );

  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  const slotLookup = useMemo(() => {
    const map = new Map<string, CalendarSlotEntry>();
    for (const s of slots) {
      map.set(s.dateIso, s);
    }
    return map;
  }, [slots]);

  const navigate = (direction: -1 | 1) => {
    setCursorDate((prev) => {
      const next = new Date(prev);
      if (viewMode === 'month') {
        next.setMonth(prev.getMonth() + direction, 1);
      } else if (viewMode === 'week') {
        next.setDate(prev.getDate() + direction * 7);
      } else {
        next.setDate(prev.getDate() + direction);
      }
      return next;
    });
  };

  const goToday = () => {
    const now = new Date();
    setCursorDate(now);
    onSelectDate?.(toIsoDate(now));
  };

  const monthCells = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const leadingBlanks = toSaturdayFirstIndex(firstOfMonth.getDay());
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ dateIso: string; dayNumber: number } | null> = [];
    for (let i = 0; i < leadingBlanks; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const cellDate = new Date(year, month, day);
      cells.push({
        dateIso: toIsoDate(cellDate),
        dayNumber: day,
      });
    }
    return cells;
  }, [cursorDate]);

  const weekDays = useMemo(() => {
    const offset = toSaturdayFirstIndex(cursorDate.getDay());
    const startOfWeek = new Date(cursorDate);
    startOfWeek.setDate(cursorDate.getDate() - offset);

    return Array.from({ length: 7 }, (_, idx) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + idx);
      return {
        dateIso: toIsoDate(d),
        dayName: ARABIC_WEEKDAYS[idx],
        dayNumber: d.getDate(),
        monthName: ARABIC_MONTHS[d.getMonth()],
      };
    });
  }, [cursorDate]);

  const headerLabel = useMemo(() => {
    const monthName = ARABIC_MONTHS[cursorDate.getMonth()];
    const year = cursorDate.getFullYear();
    if (viewMode === 'day') {
      return `${cursorDate.getDate()} ${monthName} ${year}`;
    }
    return `${monthName} ${year}`;
  }, [cursorDate, viewMode]);

  return (
    <div
      className={cn(
        'rounded-royal border border-[#F7F4ED]/10 bg-[#191919] text-[#F7F4ED]',
        compact ? 'p-4' : 'p-5 sm:p-6'
      )}
    >
      {/* شريط التحكم العلوي للتقويم */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F4ED]/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#101010] text-[#C6A15B]">
            <CalendarIcon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-[#F7F4ED]">
              {headerLabel}
            </h3>
            <p className="text-[11px] text-[#929292]">
              التوقيت المحلي المعتمد (توقيت صنعاء UTC+3)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allowModeSwitch && (
            <div
              role="tablist"
              aria-label="نمط عرض التقويم"
              className="inline-flex rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-1"
            >
              {(
                [
                  { id: 'month', label: 'شهري' },
                  { id: 'week', label: 'أسبوعي' },
                  { id: 'day', label: 'يومي' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-xs font-medium transition',
                    viewMode === tab.id
                      ? 'bg-[#C6A15B] text-[#101010]'
                      : 'text-[#929292] hover:text-[#F7F4ED]'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="الفترة السابقة"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F7F4ED]/12 bg-[#101010] text-[#F7F4ED] hover:border-[#C6A15B]/50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToday}
              className="h-8 rounded-lg border border-[#F7F4ED]/12 bg-[#101010] px-2.5 text-xs text-[#E2C98F] hover:border-[#C6A15B]/50"
            >
              اليوم
            </button>
            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="الفترة التالية"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F7F4ED]/12 bg-[#101010] text-[#F7F4ED] hover:border-[#C6A15B]/50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* العرض الشهري */}
      {viewMode === 'month' && (
        <div className="mt-4">
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-medium text-[#929292]">
            {ARABIC_WEEKDAYS.map((day) => (
              <div key={day} className="py-1.5">
                {day}
              </div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {monthCells.map((cell, index) => {
              if (!cell) {
                return <div key={`empty-${index}`} className="h-11 sm:h-14" />;
              }
              const slot = slotLookup.get(cell.dateIso);
              const status: CalendarStatus = slot?.status ?? 'AVAILABLE';
              const isSelected = selectedDate === cell.dateIso;
              const isToday = todayIso === cell.dateIso;
              const isPast = cell.dateIso < todayIso;
              const isBlocked =
                status === 'CONFIRMED' || status === 'UNAVAILABLE' || isPast;

              return (
                <button
                  key={cell.dateIso}
                  type="button"
                  disabled={isBlocked && Boolean(onSelectDate)}
                  onClick={() => {
                    setCursorDate(parseIsoDate(cell.dateIso));
                    onSelectDate?.(cell.dateIso);
                  }}
                  aria-label={`${cell.dateIso} - ${CALENDAR_STATUS_META[status].labelAr}`}
                  className={cn(
                    'group relative flex h-11 sm:h-14 flex-col items-center justify-center rounded-xl border text-xs transition',
                    isSelected
                      ? 'border-[#C6A15B] bg-[#C6A15B]/20 text-[#F7F4ED] ring-1 ring-[#C6A15B]'
                      : 'border-[#F7F4ED]/8 bg-[#101010]/80 text-[#F7F4ED] hover:border-[#C6A15B]/45',
                    isBlocked && 'opacity-45 cursor-not-allowed',
                    isToday && !isSelected && 'border-[#E2C98F]/45'
                  )}
                >
                  <span className="font-semibold">{cell.dayNumber}</span>
                  <span
                    className={cn(
                      'mt-1 h-1.5 w-1.5 rounded-full',
                      CALENDAR_STATUS_META[status].dotClass
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* العرض الأسبوعي */}
      {viewMode === 'week' && (
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-7">
          {weekDays.map((day) => {
            const slot = slotLookup.get(day.dateIso);
            const status: CalendarStatus = slot?.status ?? 'AVAILABLE';
            const isSelected = selectedDate === day.dateIso;

            return (
              <button
                key={day.dateIso}
                type="button"
                onClick={() => {
                  setCursorDate(parseIsoDate(day.dateIso));
                  onSelectDate?.(day.dateIso);
                }}
                className={cn(
                  'flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-2 rounded-xl border p-3 text-start sm:text-center transition',
                  isSelected
                    ? 'border-[#C6A15B] bg-[#C6A15B]/15'
                    : 'border-[#F7F4ED]/10 bg-[#101010] hover:border-[#C6A15B]/40'
                )}
              >
                <div>
                  <p className="text-xs text-[#929292]">{day.dayName}</p>
                  <p className="font-display text-base font-bold text-[#F7F4ED]">
                    {day.dayNumber} {day.monthName}
                  </p>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px]',
                    CALENDAR_STATUS_META[status].badgeClass
                  )}
                >
                  {CALENDAR_STATUS_META[status].labelAr}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* العرض اليومي */}
      {viewMode === 'day' && (
        <div className="mt-4 space-y-2">
          {DAILY_HOURS.map((windowLabel) => {
            const currentIso = toIsoDate(cursorDate);
            const slot = slotLookup.get(currentIso);
            const status: CalendarStatus = slot?.status ?? 'AVAILABLE';
            return (
              <div
                key={windowLabel}
                className="flex items-center justify-between rounded-xl border border-[#F7F4ED]/10 bg-[#101010] px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-2.5 text-[#F7F4ED]">
                  <Clock className="h-4 w-4 text-[#C6A15B]" />
                  <span className="font-medium" dir="ltr">
                    {windowLabel}
                  </span>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]',
                    CALENDAR_STATUS_META[status].badgeClass
                  )}
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      CALENDAR_STATUS_META[status].dotClass
                    )}
                  />
                  {CALENDAR_STATUS_META[status].labelAr}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* دليل الحالات الخمس المعتمدة */}
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#F7F4ED]/10 pt-3 text-[11px] text-[#929292]">
        {(
          ['AVAILABLE', 'PENDING', 'CONFIRMED', 'UNAVAILABLE', 'CANCELLED'] as const
        ).map((statusKey) => (
          <span key={statusKey} className="inline-flex items-center gap-1.5">
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                CALENDAR_STATUS_META[statusKey].dotClass
              )}
            />
            <span>{CALENDAR_STATUS_META[statusKey].labelAr}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
