import React from 'react';
import Link from 'next/link';
import { BadgeCheck, Building2, CalendarCheck, MapPin, Star } from 'lucide-react';
import type { PublicArtistSummary } from '@/server/services/marketplace-preview.service';
import { formatMoney } from '@/lib/currency';
import { LuxuryCard } from '@/components/ui/Card';

/**
 * بطاقة الفنان العامة بالهوية الجديدة (أبيض نقي + عناوين زرقاء ملكية + لمسات ذهبية).
 * لا تعرض مطلقاً أي بيانات خاصة بالعملاء أو تفاصيل حجوزاتهم.
 */
export function ArtistCard({ artist }: { artist: PublicArtistSummary }) {
  return (
    <LuxuryCard className="group overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-[#08265C] to-[#061B42]">
          {artist.coverUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={artist.coverUrl}
              alt={artist.stageName}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#104A9C] via-[#08265C] to-[#061B42] text-[#F0D99E]">
              <span className="font-display text-lg font-bold">
                {artist.categoryNameAr}
              </span>
            </div>
          )}
          <span className="absolute top-3 start-3 rounded-full border border-[#D5AD59]/60 bg-[#FFFFFF]/95 px-3 py-1 text-xs font-bold text-[#08265C] shadow-sm">
            {artist.categoryNameAr}
          </span>
          {artist.isVerified && (
            <span className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-full bg-[#168B68] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF] shadow-sm">
              <BadgeCheck className="h-3.5 w-3.5" />
              موثّق
            </span>
          )}
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#08265C] group-hover:text-[#104A9C] transition-colors">
                {artist.stageName}
              </h3>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#718096]">
                <MapPin className="h-3.5 w-3.5 text-[#104A9C]" />
                {artist.cityNameAr}
              </p>
            </div>
            {artist.averageRating !== null && (
              <div className="inline-flex items-center gap-1 rounded-lg border border-[#D5AD59]/45 bg-[#F0D99E]/25 px-2 py-1 text-xs font-bold text-[#08265C]">
                <Star className="h-3.5 w-3.5 fill-[#D5AD59] text-[#D5AD59]" />
                {artist.averageRating.toFixed(1)}
              </div>
            )}
          </div>

          {artist.officeName && (
            <p className="inline-flex items-center gap-1.5 text-xs text-[#718096]">
              <Building2 className="h-3.5 w-3.5 text-[#08265C]" />
              إدارة: {artist.officeName}
            </p>
          )}

          {artist.nearestAvailableDate && (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168B68]">
              <CalendarCheck className="h-3.5 w-3.5" />
              أقرب موعد متاح: {artist.nearestAvailableDate}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#EAF1FC] bg-[#F7F9FD]/65 px-5 py-4">
        <div>
          <span className="block text-[11px] text-[#718096]">يبدأ السعر من</span>
          <span className="font-display text-base font-extrabold text-[#08265C]">
            {formatMoney(artist.startingPrice, artist.currencyCode)}
          </span>
        </div>
        <Link
          href={`/artists/${artist.slug}`}
          className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-gold-cta px-4 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E] transition hover:brightness-105"
        >
          عرض الملف والحجز
        </Link>
      </div>
    </LuxuryCard>
  );
}
