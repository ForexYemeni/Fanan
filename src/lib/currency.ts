export type SupportedCurrencyCode = 'YER' | 'SAR' | 'USD' | 'AED' | 'OMR' | 'QAR';

export interface CurrencyConfig {
  code: SupportedCurrencyCode | string;
  nameAr: string;
  nameEn: string;
  symbolAr: string;
  symbolEn: string;
  decimals: number;
  isDefault: boolean;
  isActive: boolean;
  sortOrder: number;
}

/**
 * إعدادات العملات الافتراضية للمنصة:
 * - العملة الرئيسية الافتراضية: الريال اليمني (YER)
 * - تدعم لوحة الإدارة تفعيل/تعطيل العملات أو إضافة عملات جديدة أو تغيير العملة الافتراضية.
 */
export const DEFAULT_CURRENCY_CODE: SupportedCurrencyCode = 'YER';
export const DEFAULT_PLATFORM_COMMISSION_PERCENT = 10;

export const INITIAL_CURRENCIES: readonly CurrencyConfig[] = [
  {
    code: 'YER',
    nameAr: 'ريال يمني',
    nameEn: 'Yemeni Rial',
    symbolAr: 'ر.ي',
    symbolEn: 'YER',
    decimals: 0,
    isDefault: true,
    isActive: true,
    sortOrder: 1,
  },
  {
    code: 'SAR',
    nameAr: 'ريال سعودي',
    nameEn: 'Saudi Riyal',
    symbolAr: 'ر.س',
    symbolEn: 'SAR',
    decimals: 2,
    isDefault: false,
    isActive: true,
    sortOrder: 2,
  },
  {
    code: 'USD',
    nameAr: 'دولار أمريكي',
    nameEn: 'US Dollar',
    symbolAr: '$',
    symbolEn: 'USD',
    decimals: 2,
    isDefault: false,
    isActive: true,
    sortOrder: 3,
  },
  {
    code: 'AED',
    nameAr: 'درهم إماراتي',
    nameEn: 'UAE Dirham',
    symbolAr: 'د.إ',
    symbolEn: 'AED',
    decimals: 2,
    isDefault: false,
    isActive: false,
    sortOrder: 4,
  },
  {
    code: 'OMR',
    nameAr: 'ريال عماني',
    nameEn: 'Omani Rial',
    symbolAr: 'ر.ع',
    symbolEn: 'OMR',
    decimals: 3,
    isDefault: false,
    isActive: false,
    sortOrder: 5,
  },
] as const;

export function getCurrencyConfig(
  code: string = DEFAULT_CURRENCY_CODE,
  catalog: readonly CurrencyConfig[] = INITIAL_CURRENCIES
): CurrencyConfig {
  const normalized = code.trim().toUpperCase();
  const match = catalog.find((c) => c.code.toUpperCase() === normalized);
  if (match) return match;
  return (
    catalog.find((c) => c.isDefault) ?? {
      code: 'YER',
      nameAr: 'ريال يمني',
      nameEn: 'Yemeni Rial',
      symbolAr: 'ر.ي',
      symbolEn: 'YER',
      decimals: 0,
      isDefault: true,
      isActive: true,
      sortOrder: 1,
    }
  );
}

export function getActiveCurrencies(
  catalog: readonly CurrencyConfig[] = INITIAL_CURRENCIES
): CurrencyConfig[] {
  return [...catalog]
    .filter((c) => c.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function formatMoney(
  amount: number,
  currencyCode: string = DEFAULT_CURRENCY_CODE,
  locale: 'ar' | 'en' = 'ar',
  catalog: readonly CurrencyConfig[] = INITIAL_CURRENCIES
): string {
  if (!Number.isFinite(amount)) {
    throw new Error('قيمة المبلغ غير صالحة للتنسيق المالي');
  }
  const currency = getCurrencyConfig(currencyCode, catalog);
  const formattedNumber = new Intl.NumberFormat(locale === 'ar' ? 'ar-YE' : 'en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: currency.decimals,
  }).format(amount);

  return locale === 'ar'
    ? `${formattedNumber} ${currency.symbolAr}`
    : `${currency.symbolEn} ${formattedNumber}`;
}

export interface CommissionResolutionInput {
  grossAmount: number;
  currencyCode?: string;
  platformDefaultPercent?: number;
  officeCustomPercent?: number | null;
  artistCustomPercent?: number | null;
}

export interface BookingFinancialBreakdown {
  grossAmount: number;
  currencyCode: string;
  appliedCommissionPercent: number;
  commissionSource: 'ARTIST_CUSTOM' | 'OFFICE_CUSTOM' | 'PLATFORM_DEFAULT';
  platformCommissionAmount: number;
  netPayableToProvider: number;
}

/**
 * محرك احتساب العمولة الصارم من جهة الخادم:
 * - الأولوية: عمولة الفنان المخصصة -> عمولة المكتب المخصصة -> عمولة المنصة الافتراضية (10%).
 * - تُحفظ النسبة وقت إبرام الاتفاقية ولا تتأثر بأثر رجعي.
 */
export function calculateBookingFinancials(
  input: CommissionResolutionInput
): BookingFinancialBreakdown {
  const {
    grossAmount,
    currencyCode = DEFAULT_CURRENCY_CODE,
    platformDefaultPercent = DEFAULT_PLATFORM_COMMISSION_PERCENT,
    officeCustomPercent = null,
    artistCustomPercent = null,
  } = input;

  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('إجمالي قيمة الحجز يجب أن يكون رقماً موجباً صالحاً');
  }

  let appliedCommissionPercent = platformDefaultPercent;
  let commissionSource: BookingFinancialBreakdown['commissionSource'] = 'PLATFORM_DEFAULT';

  if (artistCustomPercent !== null && artistCustomPercent !== undefined) {
    appliedCommissionPercent = artistCustomPercent;
    commissionSource = 'ARTIST_CUSTOM';
  } else if (officeCustomPercent !== null && officeCustomPercent !== undefined) {
    appliedCommissionPercent = officeCustomPercent;
    commissionSource = 'OFFICE_CUSTOM';
  }

  if (
    !Number.isFinite(appliedCommissionPercent) ||
    appliedCommissionPercent < 0 ||
    appliedCommissionPercent > 100
  ) {
    throw new Error('نسبة العمولة يجب أن تكون بين 0% و 100%');
  }

  const currency = getCurrencyConfig(currencyCode);
  const factor = Math.pow(10, currency.decimals);
  // حساب دقيق باستخدام نقاط الأساس لمنع أخطاء الفاصلة العائمة
  const rawCommission = (grossAmount * Math.round(appliedCommissionPercent * 100)) / 10000;
  const platformCommissionAmount = Math.round(rawCommission * factor) / factor;
  const netPayableToProvider = Math.round((grossAmount - platformCommissionAmount) * factor) / factor;

  return {
    grossAmount,
    currencyCode: currency.code,
    appliedCommissionPercent,
    commissionSource,
    platformCommissionAmount,
    netPayableToProvider,
  };
}
