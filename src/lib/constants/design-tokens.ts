export const BRAND = {
  nameAr: 'فنّان',
  nameEn: 'FANAN',
  fullTitle: 'FANAN | فنّان',
  subtitleAr: 'منصة الحجوزات الفنية المتكاملة',
  subtitleEn: 'Integrated Artistic Booking Platform',
  sloganAr: 'كل الفن الذي تبحث عنه... في مكان واحد.',
  sloganLine1Ar: 'كل الفن الذي تبحث عنه...',
  sloganLine2Ar: 'في مكان واحد.',
  sloganEn: 'All the artistry you seek... in one royal destination.',
} as const;

/**
 * نظام الألوان الموحد الجديد (Design Tokens) المعتمد من المرجع البصري الرسمي:
 * أزرق ملكي عميق + أبيض نقي وناعم + ذهبي فاخر للتمييز الرفيع.
 */
export const FANAN_PALETTE = {
  primaryNavy: '#08265C',
  royalBlue: '#104A9C',
  deepBlue: '#061B42',
  lightBlue: '#EAF1FC',
  pureWhite: '#FFFFFF',
  softWhite: '#F7F9FD',
  luxuryGold: '#D5AD59',
  lightGold: '#F0D99E',
  textDark: '#14213D',
  textMuted: '#718096',
  success: '#168B68',
  danger: '#D84A55',
} as const;

// الحفاظ على التوافق البرمجي لأي استيرادات مرتبطة بنظام الهوية
export const ROYAL_COLORS = FANAN_PALETTE;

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
    cellClass: string;
    dotClass: string;
  }
> = {
  AVAILABLE: {
    labelAr: 'متاح للحجز',
    labelEn: 'Available',
    badgeClass: 'bg-[#168B68]/10 text-[#168B68] border-[#168B68]/30',
    cellClass:
      'bg-[#FFFFFF] border-[#EAF1FC] text-[#14213D] hover:border-[#104A9C] hover:bg-[#EAF1FC]/50',
    dotClass: 'bg-[#168B68]',
  },
  PENDING: {
    labelAr: 'حجز مبدئي قيد المراجعة',
    labelEn: 'Pending Hold',
    badgeClass: 'bg-[#D5AD59]/15 text-[#08265C] border-[#D5AD59]/45',
    cellClass: 'bg-[#F0D99E]/25 border-[#D5AD59]/50 text-[#08265C]',
    dotClass: 'bg-[#D5AD59]',
  },
  CONFIRMED: {
    labelAr: 'حجز مؤكد',
    labelEn: 'Confirmed',
    badgeClass: 'bg-[#08265C]/10 text-[#08265C] border-[#08265C]/30',
    cellClass: 'bg-[#EAF1FC] border-[#104A9C]/30 text-[#08265C]',
    dotClass: 'bg-[#104A9C]',
  },
  UNAVAILABLE: {
    labelAr: 'غير متاح',
    labelEn: 'Unavailable',
    badgeClass: 'bg-[#718096]/12 text-[#718096] border-[#718096]/30',
    cellClass: 'bg-[#F7F9FD] border-[#EAF1FC] text-[#718096]',
    dotClass: 'bg-[#718096]',
  },
  CANCELLED: {
    labelAr: 'ملغي',
    labelEn: 'Cancelled',
    badgeClass: 'bg-[#D84A55]/10 text-[#D84A55] border-[#D84A55]/30',
    cellClass: 'bg-[#D84A55]/5 border-[#D84A55]/25 text-[#D84A55]',
    dotClass: 'bg-[#D84A55]',
  },
};
