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
    <div className="min-h-screen bg-[#101010] text-[#F7F4ED] flex flex-col">
      <header className="border-b border-[#C6A15B]/20 bg-[#101010]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F7F4ED]/12 bg-[#191919] px-4 py-2 text-xs font-medium text-[#E2C98F] hover:border-[#C6A15B]/50 transition"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            العودة للرئيسية
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        {children}
      </main>
    </div>
  );
}
