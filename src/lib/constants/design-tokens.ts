export const BRAND = {
  nameAr: 'فنّان',
  nameEn: 'FANAN',
  fullTitle: 'FANAN | فنّان',
  sloganAr: 'كل الفن الذي تبحث عنه... في مكان واحد.',
  sloganEn: 'All the artistry you seek... in one royal destination.',
} as const;

export const ROYAL_COLORS = {
  royalBlack: '#101010',
  luxuryGold: '#C6A15B',
  softGold: '#E2C98F',
  ivory: '#F7F4ED',
  darkSurface: '#191919',
  mutedGray: '#929292',
  successGreen: '#238B65',
  dangerRed: '#B94747',
} as const;

export const ROYAL_FONTS = {
  body: 'IBM Plex Sans Arabic',
  display: 'Cairo',
} as const;

export type CalendarStatus =
  | 'AVAILABLE'
  | 'PENDING'
  | 'CONFIRMED'
  | 'UNAVAILABLE'
  | 'CANCELLED';

export const CALENDAR_STATUS_META: Record<
  CalendarStatus,
  {
    labelAr: string;
    labelEn: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  AVAILABLE: {
    labelAr: 'متاح للحجز',
    labelEn: 'Available',
    badgeClass: 'bg-[#238B65]/15 text-[#F7F4ED] border-[#238B65]/50',
    dotClass: 'bg-[#238B65]',
  },
  PENDING: {
    labelAr: 'حجز مبدئي قيد المراجعة',
    labelEn: 'Pending Hold',
    badgeClass: 'bg-[#C6A15B]/20 text-[#E2C98F] border-[#C6A15B]/50',
    dotClass: 'bg-[#C6A15B]',
  },
  CONFIRMED: {
    labelAr: 'حجز مؤكد',
    labelEn: 'Confirmed',
    badgeClass: 'bg-[#238B65]/25 text-[#F7F4ED] border-[#238B65]',
    dotClass: 'bg-[#238B65]',
  },
  UNAVAILABLE: {
    labelAr: 'غير متاح',
    labelEn: 'Unavailable',
    badgeClass: 'bg-[#929292]/15 text-[#929292] border-[#929292]/40',
    dotClass: 'bg-[#929292]',
  },
  CANCELLED: {
    labelAr: 'ملغي',
    labelEn: 'Cancelled',
    badgeClass: 'bg-[#B94747]/15 text-[#F7F4ED] border-[#B94747]/50',
    dotClass: 'bg-[#B94747]',
  },
};
