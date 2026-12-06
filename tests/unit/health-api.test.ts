import { describe, expect, it } from 'vitest';
import { GET } from '@/app/api/health/route';

describe('PHASE 1 — نقطة فحص الصحة (/api/health)', () => {
  it('ترجع حالة النظام النشطة وإعدادات الريال اليمني والعمولة 10%', async () => {
    const response = await GET();
    expect(response.status).toBe(200);

    const payload = await response.json();
    expect(payload.status).toBe('ok');
    expect(payload.rtl).toBe(true);
    expect(payload.defaultLocale).toBe('ar');
    expect(payload.financialDefaults.defaultCurrency).toBe('YER');
    expect(payload.financialDefaults.defaultCommissionPercent).toBe(10);
    expect(payload.financialDefaults.customizablePerArtist).toBe(true);
    expect(payload.financialDefaults.activeCurrencies).toContain('YER');
  });
});
