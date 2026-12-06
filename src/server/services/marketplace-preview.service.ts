import { FOUNDATIONAL_CATEGORIES, type ArtisticCategory } from '@/lib/constants/categories';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PLATFORM_COMMISSION_PERCENT,
  INITIAL_CURRENCIES,
  type CurrencyConfig,
} from '@/lib/currency';

/**
 * عقد بيانات الفنان العام المعروض للزوار والعملاء.
 * ملاحظة أمنية صارمة: لا يحتوي هذا العقد على أي بيانات عملاء أو تفاصيل حجوزات خاصة.
 */
export interface PublicArtistSummary {
  id: string;
  slug: string;
  stageName: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  categorySlug: string;
  categoryNameAr: string;
  citySlug: string;
  cityNameAr: string;
  officeName: string | null;
  isVerified: boolean;
  startingPrice: number;
  currencyCode: string;
  averageRating: number | null;
  completedBookingsCount: number;
  nearestAvailableDate: string | null;
}

export interface FeaturedOfferSummary {
  id: string;
  titleAr: string;
  artistStageName: string;
  artistSlug: string;
  categoryNameAr: string;
  priceAmount: number;
  currencyCode: string;
  durationHours: number;
  validUntil: string;
}

export interface PublicCustomerReviewSummary {
  id: string;
  /** يُعرض الاسم المختصر المصرح به فقط (مثل: م. العولقي) دون كشف معلومات الاتصال أو تفاصيل الحجز الخاصة */
  displayInitialsAr: string;
  eventCategoryAr: string;
  artistStageName: string;
  rating: number;
  commentAr: string;
  createdAtIso: string;
}

export interface MarketplaceHomeSnapshot {
  defaultCurrency: string;
  defaultCommissionPercent: number;
  currencies: readonly CurrencyConfig[];
  categories: readonly ArtisticCategory[];
  featuredArtists: PublicArtistSummary[];
  mostRequestedArtists: PublicArtistSummary[];
  nearestAvailableArtists: PublicArtistSummary[];
  newestArtists: PublicArtistSummary[];
  specialOffers: FeaturedOfferSummary[];
  verifiedReviews: PublicCustomerReviewSummary[];
}

/**
 * خدمة قراءة بيانات الواجهة الرئيسية (المرحلة الأولى):
 * التزاماً صارماً بالقاعدة رقم (8): لا تُستخدم أي بيانات فنانين أو تقييمات وهمية في الإنتاج.
 * في المرحلة الثانية والثالثة يتم ربط هذه الدالة مباشرة بقاعدة بيانات PostgreSQL عبر Prisma.
 */
export async function getMarketplaceHomeSnapshot(): Promise<MarketplaceHomeSnapshot> {
  return {
    defaultCurrency: DEFAULT_CURRENCY_CODE,
    defaultCommissionPercent: DEFAULT_PLATFORM_COMMISSION_PERCENT,
    currencies: INITIAL_CURRENCIES,
    categories: FOUNDATIONAL_CATEGORIES.filter((c) => c.isActive),
    featuredArtists: [],
    mostRequestedArtists: [],
    nearestAvailableArtists: [],
    newestArtists: [],
    specialOffers: [],
    verifiedReviews: [],
  };
}
