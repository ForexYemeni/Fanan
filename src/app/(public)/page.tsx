import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  BadgePercent,
  BarChart3,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Handshake,
  Headset,
  MessageSquareText,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { BRAND } from '@/lib/constants/design-tokens';
import { getMarketplaceHomeSnapshot } from '@/server/services/marketplace-preview.service';
import { formatMoney } from '@/lib/currency';
import { AdvancedSearchBar } from '@/components/marketplace/AdvancedSearchBar';
import { HeroShowcaseTrigger } from '@/components/marketplace/HeroShowcaseTrigger';
import { ArtistCard } from '@/components/marketplace/ArtistCard';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import { LuxuryCard, SectionHeading } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';

const PLATFORM_FEATURES = [
  {
    title: 'فنانون ومكاتب موثقة',
    icon: <Star className="h-6 w-6 text-[#08265C] fill-[#08265C]" />,
    goldDot: true,
  },
  {
    title: 'حجز مرن وسهل',
    icon: <CalendarCheck2 className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
  {
    title: 'محادثات مباشرة',
    icon: <MessageSquareText className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
  {
    title: 'دفع آمن وموثوق',
    icon: <ShieldCheck className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
  {
    title: 'اتفاقيات حجز ملزمة',
    icon: <Handshake className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
  {
    title: 'ضمان الفنان البديل للطوارئ',
    icon: <RefreshCcw className="h-6 w-6 text-[#104A9C]" />,
    goldDot: true,
  },
  {
    title: 'تقييمات حقيقية',
    icon: <BarChart3 className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
  {
    title: 'عروض وخصومات',
    icon: <BadgePercent className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
  {
    title: 'دعم فني متخصص',
    icon: <Headset className="h-6 w-6 text-[#08265C]" />,
    goldDot: false,
  },
] as const;

export default async function HomePage() {
  const snapshot = await getMarketplaceHomeSnapshot();

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 1. HERO SECTION الملكي الأزرق والذهبي مع المنحنيات البيضاء والذهبية */}
      <section className="relative overflow-hidden bg-royal-hero text-[#FFFFFF]">
        {/* منحنى علوي رفيع أبيض وذهبي يفصل الهيدر الأبيض عن القسم الأزرق الملكي */}
        <div
          className="pointer-events-none relative z-10 -mt-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-full sm:h-10"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0H1440V18C1180 52 840 6 480 28C240 42 95 26 0 12V0Z"
              fill="#FFFFFF"
            />
            <path
              d="M0 13C115 28 255 43 485 29C845 7 1182 52 1440 19"
              stroke="#D5AD59"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        {/* إضاءة مسرحية زرقاء ناعمة في الخلفية */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(16,74,156,0.45),transparent_55%),radial-gradient(circle_at_20%_65%,rgba(213,173,89,0.14),transparent_48%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 sm:pt-8 sm:pb-24 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* النص الرئيسي والأزرار (يمين في RTL) */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5AD59]/45 bg-[#08265C]/75 px-4 py-1.5 text-xs font-bold text-[#F0D99E] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#D5AD59]" />
                <span>{BRAND.subtitleAr}</span>
              </div>

              <h1 className="font-display font-extrabold tracking-tight">
                <span className="block text-3xl sm:text-5xl lg:text-[54px] leading-tight text-[#FFFFFF]">
                  فنّان <span className="font-light text-[#D5AD59]">|</span>{' '}
                  <span dir="ltr" className="tracking-wider">
                    FANAN
                  </span>
                </span>
                <span className="mt-3 block text-2xl sm:text-4xl font-extrabold leading-[1.35] text-[#FFFFFF]">
                  {BRAND.sloganLine1Ar}
                </span>
                <span className="mt-1 block text-2xl sm:text-4xl font-extrabold leading-[1.35] text-[#F0D99E]">
                  {BRAND.sloganLine2Ar}
                </span>
              </h1>

              {/* فاصل زخرفي ذهبي رفيع مطابق للصورة المرجعية */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center lg:justify-start gap-2.5 py-0.5"
              >
                <span className="h-[1px] w-14 bg-gradient-to-l from-[#D5AD59] to-transparent" />
                <span className="h-2 w-2 rotate-45 bg-[#D5AD59]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#F0D99E]" />
                <span className="h-[1px] w-14 bg-gradient-to-r from-[#D5AD59] to-transparent" />
              </div>

              <p className="mx-auto lg:mx-0 max-w-2xl text-sm sm:text-base leading-[1.9] text-[#EAF1FC]/90">
                احجز نخبة الفنانين، عازفي العود والأورج، الفرق الموسيقية، وخدمات التصوير والصوتيات وتنظيم المناسبات عبر منصة رسمية موثوقة، وتقويم ذكي يمنع تضارب المواعيد، وتسعير مرن بالريال اليمني والعملات المعتمدة.
              </p>

              {/* زرا الدعوة لاتخاذ إجراء مطابقان للصورة المرجعية */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  href="/artists"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gold-cta px-7 text-sm sm:text-base font-extrabold text-[#08265C] shadow-goldCta border border-[#F0D99E] transition hover:brightness-[1.04] active:scale-[0.99]"
                >
                  <Search className="h-4 w-4 text-[#08265C]" strokeWidth={2.4} />
                  <span>استكشف الفنانين والخدمات</span>
                  <ArrowLeft className="h-4 w-4 text-[#08265C]" strokeWidth={2.4} />
                </Link>

                <HeroShowcaseTrigger />
              </div>
            </div>

            {/* الصورة الفنية المسرحية الكبيرة (العود + الأورج + الميكروفون + سماعات DJ) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-[#D5AD59]/30 via-[#104A9C]/25 to-transparent blur-xl"
                />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-[#D5AD59]/45 bg-[#061B42] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero-navy-stage.jpg"
                    alt="مسرح منصة فنّان — العود العربي والأورج والميكروفون الاحترافي وسماعات DJ"
                    className="h-64 sm:h-80 lg:h-[360px] w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061B42]/55 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* منحنى سفلي أبيض وذهبي ناعم يفصل الـ Hero عن بطاقات المميزات */}
        <div
          className="pointer-events-none relative z-10 -mb-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-full sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0 24C280 82 640 -8 1020 42C1215 67 1355 56 1440 34V84H0V24Z"
              fill="#EAF1FC"
              fillOpacity="0.65"
            />
            <path
              d="M0 38C310 90 690 6 1060 52C1240 74 1365 62 1440 44V84H0V38Z"
              fill="#F7F9FD"
            />
            <path
              d="M0 36C310 88 690 4 1060 50C1240 72 1365 60 1440 42"
              stroke="#D5AD59"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </section>

      {/* 2. بطاقات المميزات التسع + شريط البحث الفاخر والتصنيفات السريعة (مطابق للمرجع) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 relative z-20 space-y-8">
        {/* شبكة بطاقات المميزات البيضاء الفاخرة */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-3">
          {PLATFORM_FEATURES.map((feat, idx) => (
            <div
              key={feat.title}
              className={`group flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#EAF1FC] bg-[#FFFFFF] px-3 py-4 sm:p-5 text-center shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5AD59]/55 hover:shadow-cardHover ${
                idx === PLATFORM_FEATURES.length - 1
                  ? 'col-span-2 sm:col-span-1'
                  : ''
              }`}
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF1FC]/75 transition-colors group-hover:bg-[#EAF1FC]">
                {feat.icon}
                {feat.goldDot && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -end-1 h-3 w-3 rounded-full border-2 border-[#FFFFFF] bg-[#D5AD59]"
                  />
                )}
              </div>
              <h2 className="font-display text-xs sm:text-sm font-extrabold text-[#14213D] group-hover:text-[#08265C]">
                {feat.title}
              </h2>
            </div>
          ))}
        </div>

        {/* شريط البحث الفاخر وأسفله كبسولات التصنيفات */}
        <div className="pt-2">
          <AdvancedSearchBar
            initialCurrency={snapshot.defaultCurrency}
            showQuickCategories={true}
          />
        </div>
      </section>

      {/* 3. التصنيفات الفنية العشرة الكاملة */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <SectionHeading
          eyebrow="القطاعات الفنية المتكاملة"
          title="تصفح جميع التصنيفات الفنية والخدمات"
          description="عشرة تصنيفات معتمدة قابلة للإدارة والتوسع الديناميكي من لوحة الإدارة العامة دون تعديل الكود."
          action={
            <Link
              href="/artists"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#104A9C]/25 bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#08265C] shadow-xs transition hover:border-[#08265C] hover:bg-[#EAF1FC]/50"
            >
              <span>عرض دليل الفنانين</span>
              <ArrowLeft className="h-3.5 w-3.5 text-[#104A9C]" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
          {snapshot.categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/artists?category=${cat.slug}`}
              className="group rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] p-4 sm:p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D5AD59] hover:shadow-cardHover"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] transition-colors group-hover:border-[#D5AD59]/50 group-hover:bg-[#EAF1FC]/60">
                <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
              </div>
              <h3 className="mt-3.5 font-display text-sm sm:text-base font-extrabold text-[#08265C] group-hover:text-[#104A9C]">
                {cat.nameAr}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#718096]">
                {cat.descriptionAr}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. فنانون مميزون */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="نخبة المنصة"
          title="فنانون مميزون"
          description="الفنانون الموثّقون المعتمدون من إدارة منصة فنّان والمكاتب الفنية الرسمية."
          action={
            <Link
              href="/artists?sortBy=featured"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#104A9C] hover:text-[#08265C]"
            >
              <span>استكشاف المميزين</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          }
        />

        {snapshot.featuredArtists.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {snapshot.featuredArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        ) : (
          <LuxuryEmptyState
            icon={<Sparkles className="h-6 w-6" />}
            title="قائمة الفنانين المميزين جاهزة لاستقبال الحسابات الموثّقة"
            description="التزاماً بمعايير المصداقية التجارية لمنصة فنّان، لا تُعرض أي ملفات تجريبية أو وهمية. ستظهر هنا حسابات الفنانين الحقيقية فور توثيقها."
            action={
              <Link
                href="/register?role=ARTIST"
                className="inline-flex min-h-[42px] items-center rounded-full bg-gold-cta px-6 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E] transition hover:brightness-105"
              >
                انضم كأول فنان موثّق
              </Link>
            }
          />
        )}
      </section>

      {/* 5. الأكثر طلباً + المتاحون في أقرب موعد + أحدث الفنانين */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="حركة السوق الحية"
          title="الأكثر طلباً • المتاحون في أقرب موعد • أحدث المنضمين"
          description="تصنيف فوري يعتمد حصرياً على سجلات الحجوزات المكتملة وتقويم التوفر الفعلي في قاعدة البيانات."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <LuxuryCard className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAF1FC] bg-[#F7F9FD] px-3 py-1.5 text-xs font-bold text-[#08265C]">
                <TrendingUp className="h-4 w-4 text-[#104A9C]" />
                الأكثر طلباً
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#08265C]">
                الأعلى إكمالاً للحجوزات المؤكدة
              </h3>
              <p className="text-xs leading-relaxed text-[#718096]">
                يُرتّب هذا القسم الفنانين تلقائياً وفق عدد الحجوزات المكتملة ومعدل التقييم الفعلي بعد كل مناسبة.
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[#104A9C]/20 bg-[#F7F9FD] p-4 text-xs text-[#718096]">
              لا توجد حجوزات مكتملة مسجلة بعد — يبدأ الترتيب تلقائياً مع أول حجز مؤكد.
            </div>
            <Link
              href="/artists?sortBy=most_requested"
              className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2.5 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 hover:bg-[#EAF1FC]/50 transition"
            >
              <span>تصفح حسب الأكثر طلباً</span>
              <ArrowLeft className="h-4 w-4 text-[#104A9C]" />
            </Link>
          </LuxuryCard>

          <LuxuryCard className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#168B68]/25 bg-[#168B68]/10 px-3 py-1.5 text-xs font-bold text-[#168B68]">
                <Clock className="h-4 w-4 text-[#168B68]" />
                المتاحون في أقرب موعد
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#08265C]">
                جاهزية فورية للمناسبات القريبة
              </h3>
              <p className="text-xs leading-relaxed text-[#718096]">
                يعرض الفنانين الذين يملكون فترات متاحة (`AVAILABLE`) خلال الأيام السبعة القادمة دون أي تعارض زمني.
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[#104A9C]/20 bg-[#F7F9FD] p-4 text-xs text-[#718096]">
              استخدم فلتر التاريخ التفاعلي للتحقق الفوري من توفر الفنانين في يوم مناسبتك.
            </div>
            <Link
              href="/artists?availableOnly=true&sortBy=nearest_available"
              className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2.5 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 hover:bg-[#EAF1FC]/50 transition"
            >
              <span>البحث عن المتاحين قريباً</span>
              <ArrowLeft className="h-4 w-4 text-[#104A9C]" />
            </Link>
          </LuxuryCard>

          <LuxuryCard className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5AD59]/45 bg-[#F0D99E]/25 px-3 py-1.5 text-xs font-bold text-[#08265C]">
                <BadgeCheck className="h-4 w-4 text-[#D5AD59]" />
                أحدث الفنانين
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#08265C]">
                مواهب ومكاتب منضمة حديثاً
              </h3>
              <p className="text-xs leading-relaxed text-[#718096]">
                يبرز الفنانين المستقلين وفناني المكاتب المعتمدين حديثاً بعد اجتياز مراجعة التوثيق وجودة الأعمال.
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[#104A9C]/20 bg-[#F7F9FD] p-4 text-xs text-[#718096]">
              بانتظار اعتماد الدفعة الأولى من ملفات الفنانين في بوابة التوثيق.
            </div>
            <Link
              href="/artists?sortBy=newest"
              className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2.5 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 hover:bg-[#EAF1FC]/50 transition"
            >
              <span>استعراض الأحدث انضماماً</span>
              <ArrowLeft className="h-4 w-4 text-[#104A9C]" />
            </Link>
          </LuxuryCard>
        </div>
      </section>

      {/* 6. عروض مميزة وشفافية التسعير بالريال اليمني */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-royal border border-[#D5AD59]/50 bg-gradient-to-br from-[#08265C] via-[#104A9C] to-[#061B42] p-6 sm:p-10 text-[#FFFFFF] shadow-cardHover">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F0D99E]/40 bg-[#FFFFFF]/10 px-3.5 py-1 text-xs font-bold text-[#F0D99E]">
                <Wallet className="h-4 w-4 text-[#D5AD59]" />
                عروض مميزة ونظام تسعير مرن وموثّق
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#FFFFFF] sm:text-3xl">
                باقات المناسبات وعروض الأسعار بالريال اليمني والعملات المعتمدة
              </h2>
              <p className="text-sm leading-relaxed text-[#EAF1FC]/85">
                تتيح منصة فنّان التفاوض المباشر الموثّق بين العميل والفنان أو المكتب الفني، مع تثبيت السعر النهائي ونسبة العمولة في اتفاقية رسمية غير قابلة للتلاعب، ومراجعة دقيقة لسندات التحويل قبل الاعتماد.
              </p>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 text-xs">
                <div className="rounded-xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 p-3.5 backdrop-blur-xs">
                  <span className="text-[#EAF1FC]/75">العملة الافتراضية</span>
                  <p className="mt-1 font-display text-base font-extrabold text-[#F0D99E]">
                    الريال اليمني ({formatMoney(100000, 'YER')})
                  </p>
                </div>
                <div className="rounded-xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 p-3.5 backdrop-blur-xs">
                  <span className="text-[#EAF1FC]/75">العملات القابلة للتحكم</span>
                  <p className="mt-1 font-display text-base font-extrabold text-[#FFFFFF]">
                    YER • SAR • USD • AED
                  </p>
                </div>
                <div className="rounded-xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 p-3.5 backdrop-blur-xs">
                  <span className="text-[#EAF1FC]/75">نسبة عمولة المنصة</span>
                  <p className="mt-1 font-display text-base font-extrabold text-[#F0D99E]">
                    {snapshot.defaultCommissionPercent}% (مخصصة لكل فنان)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] p-6 text-[#14213D] shadow-card space-y-4">
                <h3 className="font-display text-lg font-extrabold text-[#08265C]">
                  العروض الموسمية وباقات المكاتب
                </h3>
                <p className="text-xs leading-relaxed text-[#718096]">
                  لا توجد عروض ترويجية منشورة حالياً. يمكن للفنانين ومديري المكاتب نشر باقات المناسبات الخاصة (زفاف، أمسيات، مؤتمرات) من داخل استوديو الفنان والمكتب.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <Link
                    href="/book"
                    className="inline-flex min-h-[42px] items-center rounded-full bg-gold-cta px-5 text-xs font-bold text-[#08265C] shadow-sm border border-[#F0D99E]"
                  >
                    بدء معالج طلب حجز
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="inline-flex min-h-[42px] items-center rounded-full border border-[#08265C]/25 px-4 text-xs font-bold text-[#08265C] hover:bg-[#EAF1FC]/60 transition"
                  >
                    تفاصيل التفاوض والسندات
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. آراء العملاء الموثّقة */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="تقييمات حقيقية بعد إتمام المناسبات"
          title="آراء العملاء"
          description="تُقبل التقييمات حصرياً من العملاء الذين أتموا حجوزات فعلية مكتملة، مع التزام صارم بعدم كشف بيانات العملاء الخاصة للعامة."
        />

        {snapshot.verifiedReviews.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {snapshot.verifiedReviews.map((review) => (
              <LuxuryCard key={review.id} className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#08265C]">
                    {review.displayInitialsAr}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#08265C]">
                    <Star className="h-3.5 w-3.5 fill-[#D5AD59] text-[#D5AD59]" />
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#718096]">
                  {review.commentAr}
                </p>
              </LuxuryCard>
            ))}
          </div>
        ) : (
          <LuxuryEmptyState
            icon={<ShieldCheck className="h-6 w-6" />}
            title="سجل تقييمات العملاء موثّق ومرتبط بالحجوزات المكتملة فقط"
            description="يمنع النظام نشر أي تقييمات غير مرتبطة بحجز مكتمل فعلياً، كما يحجب أرقام هواتف العملاء وعناوين مناسباتهم الخاصة عن العرض العام."
            action={
              <div className="inline-flex items-center gap-2 rounded-full border border-[#168B68]/30 bg-[#168B68]/10 px-4 py-2 text-xs font-bold text-[#168B68]">
                <CheckCircle2 className="h-4 w-4" />
                <span>تقييمات حقيقية 100% خالية من الشهادات الوهمية</span>
              </div>
            }
          />
        )}
      </section>
    </div>
  );
}
