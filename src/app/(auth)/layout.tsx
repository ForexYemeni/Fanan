import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F7F9FD] text-[#14213D] flex flex-col">
      <header className="border-b border-[#EAF1FC] bg-[#FFFFFF] shadow-[0_4px_20px_-8px_rgba(8,38,92,0.08)]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 hover:bg-[#EAF1FC]/60 transition"
          >
            <ArrowRight className="h-3.5 w-3.5 text-[#104A9C]" />
            العودة للرئيسية
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-4 py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#EAF1FC]/80 to-transparent"
        />
        <div className="relative z-10 w-full flex justify-center">{children}</div>
      </main>
    </div>
  );
}
