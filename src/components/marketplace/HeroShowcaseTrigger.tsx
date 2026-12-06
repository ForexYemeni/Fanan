'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarCheck2,
  FileSignature,
  Play,
  RefreshCcw,
  ShieldCheck,
} from 'lucide-react';
import { LuxuryModal } from '@/components/ui/Modal';

export function HeroShowcaseTrigger() {
  const [open, setOpen] = useState(false);

  const steps = [
    {
      title: '1. استكشاف موثّق وبحث ذكي',
      desc: 'تصفح الفنانين والمكاتب الموثّقة حسب نوع الفن، المدينة، التاريخ، والميزانية بالريال اليمني والعملات المعتمدة.',
      icon: <ShieldCheck className="h-5 w-5 text-[#08265C]" />,
    },
    {
      title: '2. تقويم حي يمنع تضارب المواعيد',
      desc: 'معالج حجز من 8 خطوات مع حجز مبدئي محمي يمنع حجز نفس الموعد من أكثر من عميل.',
      icon: <CalendarCheck2 className="h-5 w-5 text-[#104A9C]" />,
    },
    {
      title: '3. تفاوض رسمي واتفاقية ملزمة',
      desc: 'تبادل عروض الأسعار داخل محادثة محمية خاصة بالحجز وتوليد اتفاقية رسمية تثبت السعر والعمولة.',
      icon: <FileSignature className="h-5 w-5 text-[#08265C]" />,
    },
    {
      title: '4. مراجعة السندات وضمان الفنان البديل',
      desc: 'توثيق سندات التحويل البنكية بدقة، مع نظام طوارئ من 10 خطوات لتوفير فنان بديل بموافقة الأطراف.',
      icon: <RefreshCcw className="h-5 w-5 text-[#168B68]" />,
    },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 sm:h-12 shrink-0 items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-[#D5AD59]/90 bg-[#041537]/80 px-3.5 sm:px-6 text-[11.5px] sm:text-sm font-bold text-[#FFFFFF] shadow-md backdrop-blur-sm transition hover:border-[#F0D99E] hover:bg-[#08265C] whitespace-nowrap"
      >
        <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-[#F0D99E] text-[#08265C]">
          <Play className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#08265C]" />
        </span>
        <span>شاهد عرض المنصة</span>
      </button>

      <LuxuryModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="جولة تعريفية في منصة FANAN | فنّان"
        subtitle="منظومة متكاملة لحجز الفنانين وتنظيم المناسبات بأعلى معايير الاحتراف والثقة"
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {steps.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-4 space-y-2"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAF1FC] bg-[#FFFFFF] shadow-xs">
                  {item.icon}
                </div>
                <h4 className="font-display text-sm font-extrabold text-[#08265C]">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-[#718096]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAF1FC] pt-4">
            <Link
              href="/how-it-works"
              onClick={() => setOpen(false)}
              className="text-xs font-bold text-[#104A9C] hover:underline"
            >
              قراءة الدليل التفصيلي الكامل
            </Link>
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="fanan-gold-pill inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-xs font-extrabold text-[#08265C]"
            >
              <span>تجربة معالج الحجز الآن</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </LuxuryModal>
    </>
  );
}
