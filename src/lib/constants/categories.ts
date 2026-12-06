export type CategoryIconKey =
  | 'oud'
  | 'org'
  | 'dj'
  | 'singing'
  | 'bands'
  | 'folklore'
  | 'photography'
  | 'sound'
  | 'lighting'
  | 'event-planning';

export interface ArtisticCategory {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  iconKey: CategoryIconKey;
  sortOrder: number;
  isActive: boolean;
}

/**
 * التصنيفات الفنية الأساسية العشرة المعتمدة في المنصة.
 * في المرحلة الثالثة (PHASE 3) تُدار هذه التصنيفات ديناميكياً بالكامل من قاعدة البيانات
 * (إضافة / تعديل / تفعيل / حذف) دون الحاجة لتعديل الكود.
 */
export const FOUNDATIONAL_CATEGORIES: readonly ArtisticCategory[] = [
  {
    slug: 'oud',
    nameAr: 'العود',
    nameEn: 'Oud Performance',
    descriptionAr: 'عازفو العود الأصيل والجلسات الطربية التراثية والملكية.',
    iconKey: 'oud',
    sortOrder: 1,
    isActive: true,
  },
  {
    slug: 'org',
    nameAr: 'الأورج',
    nameEn: 'Keyboard & Org',
    descriptionAr: 'عازفو الأورج والمقامات الشرقية والتوزيع الموسيقي الحي.',
    iconKey: 'org',
    sortOrder: 2,
    isActive: true,
  },
  {
    slug: 'dj',
    nameAr: 'DJ',
    nameEn: 'DJ & Live Mixing',
    descriptionAr: 'منسقو الموسيقى الاحترافية لحفلات الزفاف والفعاليات الكبرى.',
    iconKey: 'dj',
    sortOrder: 3,
    isActive: true,
  },
  {
    slug: 'singing',
    nameAr: 'الغناء',
    nameEn: 'Vocalists & Singers',
    descriptionAr: 'نخبة المطربين والمطربات للأمسيات الخاصة والمناسبات الفاخرة.',
    iconKey: 'singing',
    sortOrder: 4,
    isActive: true,
  },
  {
    slug: 'bands',
    nameAr: 'الفرق الموسيقية',
    nameEn: 'Musical Ensembles',
    descriptionAr: 'فرق موسيقية متكاملة بقيادة احترافية وتناغم مسرحي راقٍ.',
    iconKey: 'bands',
    sortOrder: 5,
    isActive: true,
  },
  {
    slug: 'folklore',
    nameAr: 'الفنون الشعبية',
    nameEn: 'Traditional Folklore',
    descriptionAr: 'فرق الرقصات والأهازيج الشعبية الأصيلة والزفات التراثية.',
    iconKey: 'folklore',
    sortOrder: 6,
    isActive: true,
  },
  {
    slug: 'photography',
    nameAr: 'التصوير',
    nameEn: 'Cinematography & Photo',
    descriptionAr: 'توثيق فوتوغرافي وسينمائي احترافي بأحدث معدات الإخراج.',
    iconKey: 'photography',
    sortOrder: 7,
    isActive: true,
  },
  {
    slug: 'sound',
    nameAr: 'الصوتيات',
    nameEn: 'Acoustic & Sound Engineering',
    descriptionAr: 'أنظمة صوتية مسرحية وهندسة صوتية فائقة النقاء للقاعات والمسارح.',
    iconKey: 'sound',
    sortOrder: 8,
    isActive: true,
  },
  {
    slug: 'lighting',
    nameAr: 'الإضاءة',
    nameEn: 'Stage & Architectural Lighting',
    descriptionAr: 'تصميم إضاءة مسرحية ومعمارية فاخرة تبرز فخامة الحدث.',
    iconKey: 'lighting',
    sortOrder: 9,
    isActive: true,
  },
  {
    slug: 'event-planning',
    nameAr: 'تنظيم المناسبات',
    nameEn: 'Luxury Event Planning',
    descriptionAr: 'إدارة وتنسيق شامل للمناسبات الملكية والمؤتمرات والحفلات.',
    iconKey: 'event-planning',
    sortOrder: 10,
    isActive: true,
  },
] as const;
