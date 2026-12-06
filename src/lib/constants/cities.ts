export interface CityOption {
  slug: string;
  nameAr: string;
  nameEn: string;
  regionAr: string;
}

export const YEMEN_AND_REGIONAL_CITIES: readonly CityOption[] = [
  { slug: 'sanaa', nameAr: 'صنعاء', nameEn: "Sana'a", regionAr: 'أمانة العاصمة' },
  { slug: 'aden', nameAr: 'عدن', nameEn: 'Aden', regionAr: 'محافظة عدن' },
  { slug: 'taiz', nameAr: 'تعز', nameEn: 'Taiz', regionAr: 'محافظة تعز' },
  { slug: 'mukalla', nameAr: 'المكلا', nameEn: 'Al Mukalla', regionAr: 'حضرموت' },
  { slug: 'seiyun', nameAr: 'سيئون', nameEn: 'Seiyun', regionAr: 'حضرموت الوادي' },
  { slug: 'ibb', nameAr: 'إب', nameEn: 'Ibb', regionAr: 'محافظة إب' },
  { slug: 'hodeidah', nameAr: 'الحديدة', nameEn: 'Al Hudaydah', regionAr: 'محافظة الحديدة' },
  { slug: 'marib', nameAr: 'مأرب', nameEn: 'Marib', regionAr: 'محافظة مأرب' },
  { slug: 'dhamar', nameAr: 'ذمار', nameEn: 'Dhamar', regionAr: 'محافظة ذمار' },
  { slug: 'regional-travel', nameAr: 'مهمة سفر خارجية / إقليمية', nameEn: 'Regional Travel', regionAr: 'حسب الاتفاق وتكاليف السفر' },
] as const;

export interface EventTypeOption {
  slug: string;
  nameAr: string;
  nameEn: string;
  typicalHours: number;
}

export const EVENT_TYPES: readonly EventTypeOption[] = [
  { slug: 'wedding', nameAr: 'حفل زفاف فاخر', nameEn: 'Luxury Wedding', typicalHours: 4 },
  { slug: 'musical-evening', nameAr: 'أمسية طربية خاصة (مقيل / سمرة)', nameEn: 'Private Musical Evening', typicalHours: 4 },
  { slug: 'corporate', nameAr: 'حفل شركات ومؤتمرات رسمية', nameEn: 'Corporate Gala & Summit', typicalHours: 3 },
  { slug: 'engagement', nameAr: 'حفل خطوبة وعقد قران', nameEn: 'Engagement Ceremony', typicalHours: 3 },
  { slug: 'festival', nameAr: 'مهرجان ثقافي أو فني', nameEn: 'Cultural & Art Festival', typicalHours: 5 },
  { slug: 'graduation', nameAr: 'حفل تخرج وتكريم', nameEn: 'Graduation & Honors', typicalHours: 3 },
] as const;
