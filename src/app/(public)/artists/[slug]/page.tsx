import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Heart,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { LuxuryCard } from '@/components/ui/Card';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';

export default async function ArtistPublicProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  return (
    <div className="space-y-8 pb-16">
      {/* الغلاف العلوي الأزرق الملكي لصفحة الفنان */}
      <div className="relative overflow-hidden border-b border-[#D5AD59]/40 bg-gradient-to-l from-[#08265C] via-[#104A9C] to-[#061B42] text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5AD59]/50 bg-[#FFFFFF]/10 px-3 py-1 text-xs font-bold text-[#F0D99E]">
                <BadgeCheck className="h-3.5 w-3.5 text-[#D5AD59]" />
                صفحة الملف الفني وتقويم التوفر
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFFFFF]">
                معرّف الملف: {decodedSlug}
              </h1>
              <p className="max-w-xl text-xs sm:text-sm text-[#EAF1FC]/85">
                تعرض صفحة الفنان العامة الصور الاحترافية، الفيديوهات، الأسعار بالريال اليمني، المكتب المسؤول، وتقويم الأيام المتاحة والمحجوزة دون كشف أي بيانات خاصة بالعملاء.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/artists"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-5 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#FFFFFF]/20"
              >
                <ArrowRight className="h-4 w-4" />
                العودة للدليل
              </Link>
              <Link
                href="/book"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold-cta px-6 text-xs font-bold text-[#08265C] shadow-goldCta border border-[#F0D99E]"
              >
                <CalendarCheck2 className="h-4 w-4" />
                طلب حجز المناسبة
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* تفاصيل حالة التوثيق والخصوصية */}
        <div className="lg:col-span-5 space-y-6">
          <LuxuryCard goldBorder className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF1FC] text-[#08265C]">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#08265C]">
                  لا يوجد سجل منشور لهذا المعرّف حالياً
                </h2>
                <p className="text-xs text-[#718096]">
                  سجل الفنانين خالٍ من البيانات التجريبية أو الوهمية
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#718096]">
              فور اعتماد وتوثيق حساب الفنان في قاعدة البيانات، ستظهر هنا باقات التسعير (الأساسي، حسب المدة، حسب المناسبة، وتكاليف السفر)، معرض الصور والفيديوهات، روابط التواصل، وزر الإضافة للمفضلة.
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
              <div className="rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-3">
                <span className="inline-flex items-center gap-1 font-bold text-[#08265C]">
                  <Wallet className="h-3.5 w-3.5 text-[#D5AD59]" />
                  التسعير المرن
                </span>
                <p className="mt-1 text-[11px] text-[#718096]">
                  بالريال اليمني والعملات المعتمدة
                </p>
              </div>
              <div className="rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] p-3">
                <span className="inline-flex items-center gap-1 font-bold text-[#08265C]">
                  <Heart className="h-3.5 w-3.5 text-[#D84A55]" />
                  قائمة المفضلة
                </span>
                <p className="mt-1 text-[11px] text-[#718096]">
                  حفظ سريع في لوحة العميل
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#168B68]/25 bg-[#168B68]/8 p-3 text-[11px] font-semibold text-[#168B68]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>تُحجب أسماء العملاء وتفاصيل حجوزاتهم الخاصة عن العرض العام.</span>
            </div>
          </LuxuryCard>
        </div>

        {/* تقويم التوفر الأزرق والأبيض */}
        <div className="lg:col-span-7">
          <InteractiveCalendar />
        </div>
      </div>
    </div>
  );
}
