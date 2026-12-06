import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { InteractiveCalendar } from '@/components/calendar/InteractiveCalendar';
import { LuxuryModal } from '@/components/ui/Modal';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { AdvancedSearchBar } from '@/components/marketplace/AdvancedSearchBar';
import { HeroShowcaseTrigger } from '@/components/marketplace/HeroShowcaseTrigger';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import SuperAdminPortalPage from '@/app/(workspace)/admin/page';
import ArtistAndOfficeStudioPage from '@/app/(workspace)/studio/page';
import CustomerAccountPortalPage from '@/app/(customer)/account/page';
import LoginPage from '@/app/(auth)/login/page';
import { ToastProvider } from '@/components/ui/ToastProvider';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

describe('اختبارات الهوية البصرية الجديدة والمكونات التفاعلية على الهاتف وسطح المكتب', () => {
  it('يعرض الهيدر الجديد بشعار FANAN، زر حساب المستخدم، تبديل اللغة، وقائمة الهاتف', () => {
    render(
      <LanguageProvider initialLocale="ar">
        <PublicNavbar />
      </LanguageProvider>
    );

    expect(
      screen.getByText('منصة الحجوزات الفنية المتكاملة')
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText('حساب المستخدم وتسجيل الدخول')
    ).toBeInTheDocument();

    // فتح قائمة الهاتف والتحقق من ظهور الروابط
    const menuBtn = screen.getByLabelText('فتح القائمة الرئيسية');
    fireEvent.click(menuBtn);
    expect(screen.getByLabelText('قائمة الجوال')).toBeInTheDocument();

    // تبديل اللغة من العربية إلى الإنجليزية
    const langBtn = screen.getByLabelText('تبديل لغة العرض');
    fireEvent.click(langBtn);
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('يشغّل زر (شاهد عرض المنصة) النافذة التعريفية التفاعلية بشكل فعلي', () => {
    render(<HeroShowcaseTrigger />);

    const triggerBtn = screen.getByRole('button', { name: /شاهد عرض المنصة/ });
    fireEvent.click(triggerBtn);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByText('جولة تعريفية في منصة FANAN | فنّان')
    ).toBeInTheDocument();
  });

  it('يعرض شريط البحث الفاخر وكبسولات التصنيفات السريعة وزر (المزيد) التفاعلي', () => {
    render(<AdvancedSearchBar />);

    expect(
      screen.getByPlaceholderText('ابحث عن فنان أو خدمة...')
    ).toBeInTheDocument();
    expect(screen.getByText('فنانو العود')).toBeInTheDocument();
    expect(screen.getByText('فنانو الأورج')).toBeInTheDocument();
    expect(screen.getByText('DJ')).toBeInTheDocument();
    expect(screen.getByText('الفرق الموسيقية')).toBeInTheDocument();
    expect(screen.getByText('المطربون')).toBeInTheDocument();
    expect(screen.getByText('التصوير')).toBeInTheDocument();
    expect(screen.getByText('الصوتيات')).toBeInTheDocument();

    // النقر على زر المزيد يظهر بقية التصنيفات
    const moreBtn = screen.getByRole('button', { name: /المزيد/ });
    fireEvent.click(moreBtn);
    expect(screen.getByText('الفنون الشعبية')).toBeInTheDocument();
    expect(screen.getByText('الإضاءة')).toBeInTheDocument();
    expect(screen.getByText('تنظيم المناسبات')).toBeInTheDocument();
  });

  it('يعرض التقويم التفاعلي الأزرق والأبيض الأنماط الثلاثة ويحترم حالات التوفر', () => {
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

    const weekTab = screen.getByRole('tab', { name: 'أسبوعي' });
    const dayTab = screen.getByRole('tab', { name: 'يومي' });
    expect(weekTab).toBeInTheDocument();
    expect(dayTab).toBeInTheDocument();

    const confirmedBtn = screen.getByRole('button', {
      name: /2027-01-20 - حجز مؤكد/,
    });
    expect(confirmedBtn).toBeDisabled();

    const availableBtn = screen.getByRole('button', {
      name: /2027-01-22 - متاح للحجز/,
    });
    expect(availableBtn).not.toBeDisabled();
    fireEvent.click(availableBtn);
    expect(onSelect).toHaveBeenCalledWith('2027-01-22');

    fireEvent.click(dayTab);
    expect(screen.getByText('20:00 - 22:00')).toBeInTheDocument();
  });

  it('يفتح النافذة المنبثقة الفاخرة ويغلقها عند الضغط على مفتاح Escape', () => {
    const handleClose = vi.fn();
    render(
      <LuxuryModal isOpen={true} onClose={handleClose} title="نافذة اختبار ملكية">
        <p>محتوى النافذة</p>
      </LuxuryModal>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('يعرض لوحات التحكم الثلاث (الإدارة، الاستوديو/المكتب، العميل) بالهوية الموحدة', () => {
    const { unmount } = render(<SuperAdminPortalPage />);
    expect(screen.getByText('لوحة الإدارة الملكية')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: /إعدادات العملات والعمولة/ })
    );
    const customInput = screen.getByLabelText(
      /نسبة مخصصة لفنان محدد/
    ) as HTMLInputElement;
    fireEvent.change(customInput, { target: { value: '5' } });
    expect(screen.getByText(/5% \(مخصصة للفنان\)/)).toBeInTheDocument();
    unmount();

    const studio = render(<ArtistAndOfficeStudioPage />);
    expect(
      screen.getByText('استوديو الفنان والمكتب الفني')
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'لوحة مدير المكتب' }));
    expect(screen.getByText('OFFICE_MANAGER')).toBeInTheDocument();
    studio.unmount();

    render(<CustomerAccountPortalPage />);
    expect(screen.getByText('لوحة العميل')).toBeInTheDocument();
  });

  it('يرفض نموذج تسجيل الدخول البيانات غير الصالحة ويعرض رسائل خطأ واضحة', () => {
    render(
      <ToastProvider>
        <LoginPage />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'تسجيل الدخول الآمن' }));
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(2);
  });
});
