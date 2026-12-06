import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';

export default async function ArtistPublicProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <LuxuryEmptyState
        icon={<ShieldAlert className="h-6 w-6" />}
        title={`الملف الفني (${decodeURIComponent(slug)}) غير متاح حالياً`}
        description="لا يوجد فنان موثّق بهذا المعرّف في السجل العام حتى الآن. فور تفعيل قاعدة البيانات وتوثيق الفنانين في المراحل القادمة، ستعرض هذه الصفحة معرض الأعمال، التسعير، تقويم التوفر، وزر طلب الحجز دون كشف أي بيانات عملاء خاصة."
        action={
          <Link
            href="/artists"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C6A15B] px-5 text-xs font-bold text-[#101010]"
          >
            <ArrowRight className="h-4 w-4" />
            العودة إلى دليل الفنانين
          </Link>
        }
      />
    </div>
  );
}
