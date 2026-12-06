import { NextResponse } from 'next/server';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PLATFORM_COMMISSION_PERCENT,
  getActiveCurrencies,
} from '@/lib/currency';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    platform: 'FANAN | فنّان',
    phase: 'PHASE_1_DESIGN_AND_CORE_PAGES',
    rtl: true,
    defaultLocale: 'ar',
    financialDefaults: {
      defaultCurrency: DEFAULT_CURRENCY_CODE,
      defaultCommissionPercent: DEFAULT_PLATFORM_COMMISSION_PERCENT,
      customizablePerArtist: true,
      customizablePerOffice: true,
      activeCurrencies: getActiveCurrencies().map((c) => c.code),
    },
    timestamp: new Date().toISOString(),
  });
}
