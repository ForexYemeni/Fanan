import React from 'react';
import Link from 'next/link';
import { BadgeCheck, Building2, CalendarCheck, MapPin, Star } from 'lucide-react';
import type { PublicArtistSummary } from '@/server/services/marketplace-preview.service';
import { formatMoney } from '@/lib/currency';
import { LuxuryCard } from '@/components/ui/Card';

/**
 * بطاقة عرض الفنان العامة — تعرض فقط البيانات المهنية المصرّح بها،
 * ولا تعرض أبداً أي بيانات خاصة بالعملاء أو تفاصيل حجوزاتهم.
 */
export function ArtistCard({ artist }: { artist: PublicArtistSummary }) {
  return (
    <LuxuryCard className="group overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative h-52 w-full overflow-hidden bg-[#101010]">
          {artist.coverUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={artist.coverUrl}
              alt={artist.stageName}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191919] to-[#101010] text-[#C6A15B]/40">
              <span className="font-display text-lg">{artist.categoryNameAr}</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#191919] to-transparent" />
          <span className="absolute top-3 start-3 rounded-full border border-[#C6A15B]/45 bg-[#101010]/85 px-3 py-1 text-xs font-medium text-[#E2C98F] backdrop-blur-sm">
            {artist.categoryNameAr}
          </span>
          {artist.isVerified && (
            <span className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-full border border-[#238B65]/60 bg-[#101010]/85 px-2.5 py-1 text-[11px] font-medium text-[#F7F4ED]">
              <BadgeCheck className="h-3.5 w-3.5 text-[#238B65]" />
              موثّق
            </span>
          )}
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[#F7F4ED] group-hover:text-[#E2C98F] transition-colors">
                {artist.stageName}
              </h3>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#929292]">
                <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
                {artist.cityNameAr}
              </p>
            </div>
            {artist.averageRating !== null && (
              <div className="inline-flex items-center gap-1 rounded-lg border border-[#C6A15B]/30 bg-[#101010] px-2 py-1 text-xs font-semibold text-[#E2C98F]">
                <Star className="h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]" />
                {artist.averageRating.toFixed(1)}
              </div>
            )}
          </div>

          {artist.officeName && (
            <p className="inline-flex items-center gap-1.5 text-xs text-[#929292]">
              <Building2 className="h-3.5 w-3.5 text-[#C6A15B]" />
              إدارة: {artist.officeName}
            </p>
          )}

          {artist.nearestAvailableDate && (
            <p className="inline-flex items-center gap-1.5 text-xs text-[#238B65]">
              <CalendarCheck className="h-3.5 w-3.5" />
              أقرب موعد متاح: {artist.nearestAvailableDate}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#F7F4ED]/10 px-5 py-4">
        <div>
          <span className="block text-[11px] text-[#929292]">يبدأ السعر الأساسي من</span>
          <span className="font-display text-base font-bold text-[#E2C98F]">
            {formatMoney(artist.startingPrice, artist.currencyCode)}
          </span>
        </div>
        <Link
          href={`/artists/${artist.slug}`}
          className="inline-flex h-9 items-center justify-center rounded-lg border border-[#C6A15B]/60 px-4 text-xs font-semibold text-[#E2C98F] transition hover:bg-[#C6A15B] hover:text-[#101010]"
        >
          عرض الملف والحجز
        </Link>
      </div>
    </LuxuryCard>
  );
}
