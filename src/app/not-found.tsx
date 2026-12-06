import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#101010] px-4 text-center text-[#F7F4ED]">
      <BrandLogo className="mb-8" />
      <div className="max-w-md rounded-royal border border-[#C6A15B]/35 bg-[#191919] p-8 shadow-luxury space-y-4">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C6A15B]/35 bg-[#101010] text-[#C6A15B]">
          <Compass className="h-6 w-6" />
        </span>
        <h1 className="font-display text-2xl font-bold text-[#F7F4ED]">
          الصفحة المطلوبة غير موجودة
        </h1>
        <p className="text-xs leading-relaxed text-[#929292]">
          تأكد من صحة الرابط أو عد إلى الصفحة الرئيسية لمنصة FANAN | فنّان.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#E2C98F] px-5 text-xs font-bold text-[#101010]"
          >
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
