import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FD] px-4 text-center text-[#14213D]">
      <BrandLogo className="mb-8" />
      <div className="max-w-md rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] p-8 shadow-cardHover space-y-4">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D5AD59]/40 bg-[#EAF1FC] text-[#08265C]">
          <Compass className="h-6 w-6" />
        </span>
        <h1 className="font-display text-2xl font-extrabold text-[#08265C]">
          الصفحة المطلوبة غير موجودة
        </h1>
        <p className="text-xs leading-relaxed text-[#718096]">
          تأكد من صحة الرابط أو عد إلى الصفحة الرئيسية لمنصة FANAN | فنّان.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center rounded-full bg-gold-cta px-6 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E]"
          >
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
