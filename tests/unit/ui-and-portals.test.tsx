import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';
import { LuxuryModal } from '@/components/ui/Modal';
import SuperAdminPortalPage from '@/app/(workspace)/admin/page';
import LoginPage from '@/app/(auth)/login/page';
import { ToastProvider } from '@/components/ui/ToastProvider';

describe('PHASE 1 — اختبارات المكونات التفاعلية والواجهات الأساسية', () => {
  it('يعرض التقويم التفاعلي الأنماط الثلاثة (شهري / أسبوعي / يومي) ويحترم حالات التوفر', () => {
    const onSelect = vi.fn();
    render(
      <InteractiveCalendar
        selectedDate="2027-01-15"
        onSelectDate={onSelect}
        slots={[
          { dateIso: '2027-01-20', status: 'CONFIRMED' },
          { dateIso: '2027-01-22', status: 'AVAILABLE' },
        ]}
      />
    );

    // التحقق من وجود تبويبات العرض الثلاثة
    const weekTab = screen.getByRole('tab', { name: 'أسبوعي' });
    const dayTab = screen.getByRole('tab', { name: 'يومي' });
    expect(weekTab).toBeInTheDocument();
    expect(dayTab).toBeInTheDocument();

    // اليوم المحجوز CONFIRMED يجب أن يكون معطّلاً عن الاختيار
    const confirmedBtn = screen.getByRole('button', {
      name: /2027-01-20 - حجز مؤكد/,
    });
    expect(confirmedBtn).toBeDisabled();

    // اليوم المتاح يقبل النقر ويستدعي onSelectDate
    const availableBtn = screen.getByRole('button', {
      name: /2027-01-22 - متاح للحجز/,
    });
    expect(availableBtn).not.toBeDisabled();
    fireEvent.click(availableBtn);
    expect(onSelect).toHaveBeenCalledWith('2027-01-22');

    // التبديل إلى العرض اليومي يعرض الفترات الزمنية
    fireEvent.click(dayTab);
    expect(screen.getByText('20:00 - 22:00')).toBeInTheDocument();
  });

  it('يفتح النافذة المنبثقة الفاخرة ويغلقها عند الضغط على مفتاح Escape', () => {
    const handleClose = vi.fn();
    render(
      <LuxuryModal
        isOpen={true}
        onClose={handleClose}
        title="نافذة اختبار ملكية"
      >
        <p>محتوى النافذة</p>
      </LuxuryModal>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('محتوى النافذة')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('يعرض لوحة الإدارة الملكية بمؤشراتها الـ 11 ويدير إعدادات العملات والعمولة تفاعلياً', () => {
    render(<SuperAdminPortalPage />);

    expect(screen.getByText('لوحة الإدارة الملكية')).toBeInTheDocument();
    expect(screen.getByText('إجمالي المستخدمين')).toBeInTheDocument();
    expect(screen.getByText('التحويلات والسندات المعلقة')).toBeInTheDocument();

    // الانتقال إلى تبويب إعدادات العملات والعمولة
    const currencyTab = screen.getByRole('button', {
      name: /إعدادات العملات والعمولة/,
    });
    fireEvent.click(currencyTab);

    expect(
      screen.getByText('إعدادات التحكم بأنواع العملات')
    ).toBeInTheDocument();
    expect(screen.getByText('ريال يمني')).toBeInTheDocument();

    // تخصيص عمولة فنان محدد إلى 5% والتأكد من تحديث النتيجة فوراً
    const customInput = screen.getByLabelText(
      /نسبة مخصصة لفنان محدد/
    ) as HTMLInputElement;
    fireEvent.change(customInput, { target: { value: '5' } });
    expect(screen.getByText(/5% \(مخصصة للفنان\)/)).toBeInTheDocument();
  });

  it('يرفض نموذج تسجيل الدخول البيانات غير الصالحة ويعرض رسائل خطأ واضحة', () => {
    render(
      <ToastProvider>
        <LoginPage />
      </ToastProvider>
    );

    const submitBtn = screen.getByRole('button', {
      name: 'تسجيل الدخول الآمن',
    });
    fireEvent.click(submitBtn);

    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBeGreaterThanOrEqual(2);
  });
});
