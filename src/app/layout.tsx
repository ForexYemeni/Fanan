import type { Metadata, Viewport } from 'next';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import './globals.css';
import { BRAND } from '@/lib/constants/design-tokens';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import { ToastProvider } from '@/components/ui/ToastProvider';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'only light',
  themeColor: '#FFFFFF',
};

export const metadata: Metadata = {
  title: {
    default: `${BRAND.fullTitle} — ${BRAND.sloganAr}`,
    template: `%s | ${BRAND.fullTitle}`,
  },
  description:
    'منصة FANAN | فنّان — منصة الحجوزات الفنية المتكاملة لحجز الفنانين والمواهب والمكاتب الفنية وتنظيم المناسبات بتقويم ذكي واتفاقيات موثّقة.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      style={{ colorScheme: 'only light', backgroundColor: '#F4F7FC' }}
    >
      <head>
        <meta name="color-scheme" content="only light" />
        <meta name="supported-color-schemes" content="light" />
        <meta name="nightmode" content="disable" />
      </head>
      <body
        style={{ backgroundColor: '#F4F7FC', color: '#14213D' }}
        className="bg-[#F4F7FC] text-[#14213D] font-sans antialiased"
      >
        <LanguageProvider initialLocale="ar">
          <ToastProvider>{children}</ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
