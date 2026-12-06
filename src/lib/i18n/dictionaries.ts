export type AppLocale = 'ar' | 'en';

export interface Dictionary {
  dir: 'rtl' | 'ltr';
  nav: {
    home: string;
    exploreArtists: string;
    categories: string;
    howItWorks: string;
    studioPortal: string;
    customerPortal: string;
    adminPortal: string;
    login: string;
    register: string;
  };
  hero: {
    badge: string;
    title: string;
    slogan: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  search: {
    artistLabel: string;
    artistPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    cityLabel: string;
    allCities: string;
    dateLabel: string;
    selectDate: string;
    currencyLabel: string;
    submitButton: string;
  };
  footer: {
    rights: string;
    privacyNote: string;
  };
}

export const DICTIONARIES: Record<AppLocale, Dictionary> = {
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      exploreArtists: 'استكشف الفنانين',
      categories: 'التصنيفات الفنية',
      howItWorks: 'كيف تعمل المنصة',
      studioPortal: 'بوابة الفنانين والمكاتب',
      customerPortal: 'لوحة العميل',
      adminPortal: 'الإدارة العامة',
      login: 'تسجيل الدخول',
      register: 'إنشاء حساب',
    },
    hero: {
      badge: 'المنصة الملكية لحجز الفنون وتنظيم المناسبات',
      title: 'FANAN | فنّان',
      slogan: 'كل الفن الذي تبحث عنه... في مكان واحد.',
      subtitle:
        'منصة تجارية موثوقة تجمع نخبة الفنانين والمكاتب الفنية والخدمات الإبداعية بتعاقدات موثّقة، تقويم لحظي مانع للتعارض، ونظام مالي محمي بالريال اليمني والعملات المعتمدة.',
      primaryCta: 'استكشف الفنانين والخدمات',
      secondaryCta: 'انضم كفنان أو مكتب فني',
    },
    search: {
      artistLabel: 'اسم الفنان أو الموهبة',
      artistPlaceholder: 'ابحث باسم الفنان أو الفرقة...',
      categoryLabel: 'نوع الفن أو الخدمة',
      allCategories: 'جميع التصنيفات الفنية',
      cityLabel: 'المدينة',
      allCities: 'جميع المدن',
      dateLabel: 'تاريخ المناسبة',
      selectDate: 'اختر التاريخ من التقويم',
      currencyLabel: 'عملة التسعير',
      submitButton: 'بحث متقدم',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة © منصة FANAN | فنّان لحجز الفنانين وتنظيم المناسبات.',
      privacyNote: 'تُحمى كافة بيانات العملاء والمحادثات وسندات التحويل ولا تُعرض للعامة مطلقاً.',
    },
  },
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      exploreArtists: 'Explore Artists',
      categories: 'Categories',
      howItWorks: 'How It Works',
      studioPortal: 'Artist & Office Studio',
      customerPortal: 'Customer Portal',
      adminPortal: 'Super Admin',
      login: 'Sign In',
      register: 'Create Account',
    },
    hero: {
      badge: 'Royal Artist & Luxury Event Booking Marketplace',
      title: 'FANAN | فنّان',
      slogan: 'All the artistry you seek... in one royal destination.',
      subtitle:
        'A verified commercial marketplace connecting elite performers, talent offices, and production services with conflict-free scheduling, formal booking agreements, and protected multi-currency accounting.',
      primaryCta: 'Explore Verified Artists',
      secondaryCta: 'Join as Artist or Office',
    },
    search: {
      artistLabel: 'Artist or Ensemble',
      artistPlaceholder: 'Search artist or band name...',
      categoryLabel: 'Artistic Category',
      allCategories: 'All Categories',
      cityLabel: 'City',
      allCities: 'All Cities',
      dateLabel: 'Event Date',
      selectDate: 'Pick date from calendar',
      currencyLabel: 'Pricing Currency',
      submitButton: 'Search Artists',
    },
    footer: {
      rights: 'All rights reserved © FANAN | فنّان Luxury Artist & Event Booking Platform.',
      privacyNote: 'All customer identities, private booking chats, and bank receipts are strictly protected.',
    },
  },
};
