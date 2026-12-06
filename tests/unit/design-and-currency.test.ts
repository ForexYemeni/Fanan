import { describe, expect, it } from 'vitest';
import {
  BRAND,
  CALENDAR_STATUS_META,
  FANAN_PALETTE,
  ROYAL_FONTS,
} from '@/lib/constants/design-tokens';
import { FOUNDATIONAL_CATEGORIES } from '@/lib/constants/categories';
import { ROLE_METADATA, USER_ROLES } from '@/lib/constants/roles';
import {
  calculateBookingFinancials,
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PLATFORM_COMMISSION_PERCENT,
  formatMoney,
  getActiveCurrencies,
  getCurrencyConfig,
} from '@/lib/currency';
import {
  artistSearchFilterSchema,
  buildArtistSearchQueryString,
} from '@/lib/validators/search';
import { loginFormSchema, registerFormSchema } from '@/lib/validators/auth';
import { getMarketplaceHomeSnapshot } from '@/server/services/marketplace-preview.service';

describe('هوية FANAN الملكية الجديدة (الأزرق الملكي + الأبيض + الذهبي) والأساس المالي', () => {
  it('يطبق نظام الألوان الموحد الجديد (12 لوناً معتمداً) والخطوط والشعار الرسمي', () => {
    expect(FANAN_PALETTE).toEqual({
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
    });
    expect(ROYAL_FONTS.body).toBe('IBM Plex Sans Arabic');
    expect(ROYAL_FONTS.display).toBe('Cairo');
    expect(BRAND.subtitleAr).toBe('منصة الحجوزات الفنية المتكاملة');
    expect(BRAND.sloganAr).toBe('كل الفن الذي تبحث عنه... في مكان واحد.');
  });

  it('يعرّف جميع الأدوار الخمسة لنظام الصلاحيات RBAC وحالات التقويم الخمس', () => {
    expect(USER_ROLES).toEqual([
      'SUPER_ADMIN',
      'OFFICE_MANAGER',
      'OFFICE_STAFF',
      'ARTIST',
      'CUSTOMER',
    ]);
    expect(ROLE_METADATA.SUPER_ADMIN.portalPath).toBe('/admin');
    expect(ROLE_METADATA.ARTIST.portalPath).toBe('/studio');
    expect(ROLE_METADATA.OFFICE_MANAGER.portalPath).toBe('/studio');
    expect(ROLE_METADATA.CUSTOMER.portalPath).toBe('/account');

    expect(Object.keys(CALENDAR_STATUS_META)).toEqual([
      'AVAILABLE',
      'PENDING',
      'CONFIRMED',
      'UNAVAILABLE',
      'CANCELLED',
    ]);
  });

  it('يتضمن التصنيفات الفنية العشرة الأساسية المعتمدة كاملة', () => {
    expect(FOUNDATIONAL_CATEGORIES).toHaveLength(10);
    const arabicNames = FOUNDATIONAL_CATEGORIES.map((c) => c.nameAr);
    expect(arabicNames).toEqual([
      'العود',
      'الأورج',
      'DJ',
      'الغناء',
      'الفرق الموسيقية',
      'الفنون الشعبية',
      'التصوير',
      'الصوتيات',
      'الإضاءة',
      'تنظيم المناسبات',
    ]);
  });

  it('يعتمد الريال اليمني (YER) كعملة افتراضية مع دعم التحكم بالعملات المتعددة', () => {
    expect(DEFAULT_CURRENCY_CODE).toBe('YER');
    const yer = getCurrencyConfig('YER');
    expect(yer.isDefault).toBe(true);
    expect(yer.symbolAr).toBe('ر.ي');

    const active = getActiveCurrencies();
    expect(active.map((c) => c.code)).toContain('YER');
    expect(active.map((c) => c.code)).toContain('SAR');
    expect(active.map((c) => c.code)).toContain('USD');

    expect(formatMoney(250000, 'YER', 'ar')).toContain('ر.ي');
  });

  it('يحسب عمولة المنصة الافتراضية (10%) والمخصصة لكل فنان أو مكتب بدقة محاسبية', () => {
    expect(DEFAULT_PLATFORM_COMMISSION_PERCENT).toBe(10);

    const example = calculateBookingFinancials({
      grossAmount: 300,
      currencyCode: 'USD',
    });
    expect(example.appliedCommissionPercent).toBe(10);
    expect(example.commissionSource).toBe('PLATFORM_DEFAULT');
    expect(example.platformCommissionAmount).toBe(30);
    expect(example.netPayableToProvider).toBe(270);

    const customArtist = calculateBookingFinancials({
      grossAmount: 500000,
      currencyCode: 'YER',
      platformDefaultPercent: 10,
      officeCustomPercent: 8,
      artistCustomPercent: 7.5,
    });
    expect(customArtist.appliedCommissionPercent).toBe(7.5);
    expect(customArtist.commissionSource).toBe('ARTIST_CUSTOM');
    expect(customArtist.platformCommissionAmount).toBe(37500);
    expect(customArtist.netPayableToProvider).toBe(462500);

    expect(() =>
      calculateBookingFinancials({ grossAmount: -100, currencyCode: 'YER' })
    ).toThrow();
    expect(() =>
      calculateBookingFinancials({
        grossAmount: 1000,
        artistCustomPercent: 120,
      })
    ).toThrow();
  });

  it('يتحقق من فلاتر البحث المتقدم ونماذج التسجيل والدخول عبر Zod', () => {
    const qs = buildArtistSearchQueryString({
      q: 'عود',
      category: 'oud',
      city: 'sanaa',
      date: '2026-12-20',
      availableOnly: true,
    });
    expect(qs).toContain('category=oud');
    expect(qs).toContain('city=sanaa');
    expect(qs).toContain('date=2026-12-20');
    expect(qs).toContain('availableOnly=true');

    const badDate = artistSearchFilterSchema.safeParse({ date: '20-12-2026' });
    expect(badDate.success).toBe(false);

    expect(
      loginFormSchema.safeParse({ identifier: 'a', password: '123' }).success
    ).toBe(false);

    expect(
      registerFormSchema.safeParse({
        fullName: 'محمد العولقي',
        email: 'artist@fanan.ye',
        phone: '+967771234567',
        accountType: 'ARTIST',
        city: 'sanaa',
        password: 'RoyalPassword1',
        confirmPassword: 'RoyalPassword1',
      }).success
    ).toBe(true);
  });

  it('يلتزم بعدم إرجاع أي بيانات وهمية في خدمة بيانات الصفحة الرئيسية', async () => {
    const snapshot = await getMarketplaceHomeSnapshot();
    expect(snapshot.defaultCurrency).toBe('YER');
    expect(snapshot.defaultCommissionPercent).toBe(10);
    expect(snapshot.featuredArtists).toEqual([]);
    expect(snapshot.mostRequestedArtists).toEqual([]);
    expect(snapshot.nearestAvailableArtists).toEqual([]);
    expect(snapshot.newestArtists).toEqual([]);
    expect(snapshot.specialOffers).toEqual([]);
    expect(snapshot.verifiedReviews).toEqual([]);
  });
});
