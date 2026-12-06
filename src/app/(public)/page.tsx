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
    icon: <Star className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C] fill-[#08265C]" />,
    goldAccent: true,
  },
  {
    title: 'حجز مرن وسهل',
    icon: <CalendarCheck2 className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
  {
    title: 'محادثات مباشرة',
    icon: <MessageSquareText className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
  {
    title: 'دفع آمن وموثوق',
    icon: <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
  {
    title: 'اتفاقيات حجز ملزمة',
    icon: <Handshake className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
  {
    title: 'ضمان الفنان البديل',
    icon: <RefreshCcw className="h-5 w-5 sm:h-6 sm:w-6 text-[#104A9C]" />,
    goldAccent: true,
  },
  {
    title: 'تقييمات حقيقية',
    icon: <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
  {
    title: 'عروض وخصومات',
    icon: <BadgePercent className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
  {
    title: 'دعم فني متخصص',
    icon: <Headset className="h-5 w-5 sm:h-6 sm:w-6 text-[#08265C]" />,
    goldAccent: false,
  },
] as const;

export default async function HomePage() {
  const snapshot = await getMarketplaceHomeSnapshot();

  return (
    <div className="space-y-12 sm:space-y-20 pb-20 bg-[#F4F7FC]">
      {/* 1. HERO SECTION البانورامي المتكامل المطابق للصورة المرجعية على الهاتف والحاسوب */}
      <section className="relative overflow-hidden bg-[#061B42] text-[#FFFFFF]">
        {/* الخلفية البانورامية للمسرح الأزرق الملكي مع العود والأورج والميكروفون وسماعات DJ على اليسار */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-panoramic-stage.jpg"
            alt="مسرح فنّان — العود والأورج والميكروفون وسماعات DJ"
            className="h-full w-full object-cover object-[18%_center] sm:object-left"
          />
          {/* طبقة دمج ملكية متدرجة تجعل النصوص العربية واضحة جداً يميناً وتُبقي الآلات متوهجة يساراً */}
          <div className="absolute inset-0 bg-gradient-to-l from-[#041434]/95 via-[#08265C]/80 to-[#061B42]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041434]/90 via-transparent to-[#041434]/35" />
        </div>

        {/* المنحنى العلوي الأبيض والذهبي */}
        <div
          className="pointer-events-none relative z-10 -mt-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-full sm:h-9"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0H1440V22C1160 50 790 4 420 26C190 40 70 28 0 14V0Z"
              fill="#F5F8FE"
            />
            <path
              d="M0 15C85 29 205 41 425 27C795 5 1162 50 1440 23"
              stroke="#D5AD59"
              strokeWidth="2.8"
            />
          </svg>
        </div>

        {/* محتوى الـ Hero التناسقي (النص يميناً والآلات ظاهرة يساراً حتى على شاشات الهواتف) */}
        <div className="relative z-10 mx-auto max-w-7xl px-3.5 pt-3 pb-12 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8">
          <div className="ms-0 max-w-[63%] min-[420px]:max-w-[60%] sm:max-w-xl lg:max-w-2xl space-y-2.5 sm:space-y-4 text-start">
            <h1 className="font-display font-extrabold tracking-tight">
              <span className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 text-[22px] min-[390px]:text-[25px] sm:text-5xl lg:text-[54px] leading-tight text-[#FFFFFF] drop-shadow-sm">
                <span>فنّان</span>
                <span className="font-light text-[#D5AD59]">|</span>
                <span dir="ltr" className="tracking-wider">
                  FANAN
                </span>
              </span>

              <span className="mt-2 block text-[17px] min-[390px]:text-[19px] sm:text-3xl lg:text-4xl font-extrabold leading-[1.35] text-[#FFFFFF]">
                {BRAND.sloganLine1Ar}
              </span>
              <span className="mt-0.5 block text-[18px] min-[390px]:text-[20px] sm:text-3xl lg:text-4xl font-extrabold leading-[1.35] text-[#E8C472]">
                {BRAND.sloganLine2Ar}
              </span>
            </h1>

            {/* الزخرفة الذهبية الرفيعة بنجمة رباعية كما في الصورة المرجعية */}
            <div
              aria-hidden="true"
              className="flex items-center justify-start gap-2 py-0.5"
            >
              <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-[#D5AD59] to-transparent" />
              <span className="h-2 w-2 rotate-45 bg-[#D5AD59]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F0D99E]" />
              <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-[#D5AD59] to-transparent" />
            </div>

            <p className="text-[11.5px] min-[390px]:text-xs sm:text-base leading-[1.8] text-[#EAF1FC]/95 drop-shadow-xs">
              احجز نخبة الفنانين، عازفي العود والأورج، الفرق الموسيقية، وخدمات التصوير والصوتيات وتنظيم المناسبات عبر منصة رسمية موثوقة، وتقويم ذكي يمنع تضارب المواعيد، وتسعير مرن بالريال اليمني والعملات المعتمدة.
            </p>
          </div>

          {/* شريط أزرار الإجراء الأفقية المتجاوبة (ذهبي يميناً + كحلي بإطار ذهبي يساراً تماماً كما في المرجع) */}
          <div className="mt-5 sm:mt-7 flex flex-row items-center justify-start gap-2 sm:gap-3.5">
            <Link
              href="/artists"
              className="fanan-gold-pill inline-flex h-11 sm:h-12 flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2.5 rounded-full px-4 sm:px-7 text-xs sm:text-sm font-extrabold text-[#14213D] transition hover:brightness-[1.03] active:scale-[0.99] whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#14213D] shrink-0" strokeWidth={2.5} />
              <span>استكشف الفنانين والخدمات</span>
              <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#14213D] shrink-0" strokeWidth={2.5} />
            </Link>

            <HeroShowcaseTrigger />
          </div>
        </div>

        {/* المنحنى السفلي الأبيض والذهبي الانسيابي الفاصل */}
        <div
          className="pointer-events-none relative z-10 -mb-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 76"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-9 w-full sm:h-14"
            preserveAspectRatio="none"
          >
            <path
              d="M0 18C290 74 670 -6 1050 40C1235 62 1365 52 1440 30V76H0V18Z"
              fill="#E5EEFB"
            />
            <path
              d="M0 32C310 84 695 8 1070 48C1245 66 1370 56 1440 38V76H0V32Z"
              fill="#F4F7FC"
            />
            <path
              d="M0 28C305 80 690 4 1065 45C1242 64 1368 54 1440 35"
              stroke="#D5AD59"
              strokeWidth="2.8"
            />
          </svg>
        </div>
      </section>

      {/* 2. شبكة بطاقات المميزات البيضاء الفاخرة + شريط البحث الدائري وكبسولات التصنيفات */}
      <section className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 -mt-5 sm:-mt-8 relative z-20 space-y-6 sm:space-y-8">
        {/* شبكة متناسقة 3×3 على الهاتف والحاسوب (9 بطاقات بيضاء فاخرة بدون أي بطاقة يتيمة) */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {PLATFORM_FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="fanan-feature-card group flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#DCE7F9] px-2 py-3.5 sm:p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5AD59]"
            >
              <div className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#EDF3FC] transition-colors group-hover:bg-[#E2ECFA]">
                {feat.icon}
                {feat.goldAccent && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -end-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#FFFFFF] bg-[#D5AD59]"
                  />
                )}
              </div>
              <h2 className="font-display text-[11px] min-[390px]:text-xs sm:text-sm font-extrabold leading-snug text-[#14213D] group-hover:text-[#08265C]">
                {feat.title}
              </h2>
            </div>
          ))}
        </div>

        {/* شريط البحث الأبيض الدائري الفاخر وأسفله التصنيفات السريعة */}
        <div>
          <AdvancedSearchBar
            initialCurrency={snapshot.defaultCurrency}
            showQuickCategories={true}
          />
        </div>
      </section>

      {/* 3. التصنيفات الفنية العشرة الكاملة */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8"
      >
        <SectionHeading
          eyebrow="القطاعات الفنية المتكاملة"
          title="تصفح جميع التصنيفات الفنية والخدمات"
          description="عشرة تصنيفات معتمدة قابلة للإدارة والتوسع الديناميكي من لوحة الإدارة العامة دون تعديل الكود."
          action={
            <Link
              href="/artists"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7F9] bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#08265C] shadow-xs transition hover:border-[#08265C]"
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
              className="fanan-feature-card group rounded-2xl border border-[#DCE7F9] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D5AD59]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EAF1FC] bg-[#F2F6FD] transition-colors group-hover:border-[#D5AD59]/50">
                <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-display text-sm sm:text-base font-extrabold text-[#08265C] group-hover:text-[#104A9C]">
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
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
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
                className="fanan-gold-pill inline-flex min-h-[42px] items-center rounded-full px-6 text-xs font-extrabold text-[#14213D] transition hover:brightness-105"
              >
                انضم كأول فنان موثّق
              </Link>
            }
          />
        )}
      </section>

      {/* 5. الأكثر طلباً + المتاحون في أقرب موعد + أحدث الفنانين */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <SectionHeading
          eyebrow="حركة السوق الحية"
          title="الأكثر طلباً • المتاحون في أقرب موعد • أحدث المنضمين"
          description="تصنيف فوري يعتمد حصرياً على سجلات الحجوزات المكتملة وتقويم التوفر الفعلي في قاعدة البيانات."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <LuxuryCard className="p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAF1FC] bg-[#F7F9FD] px-3 py-1 text-xs font-bold text-[#08265C]">
                <TrendingUp className="h-4 w-4 text-[#104A9C]" />
                الأكثر طلباً
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#08265C]">
                الأعلى إكمالاً للحجوزات المؤكدة
              </h3>
              <p className="text-xs leading-relaxed text-[#718096]">
                يُرتّب هذا القسم الفنانين تلقائياً وفق عدد الحجوزات المكتملة ومعدل التقييم الفعلي بعد كل مناسبة.
              </p>
            </div>
            <Link
              href="/artists?sortBy=most_requested"
              className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 transition"
            >
              <span>تصفح حسب الأكثر طلباً</span>
              <ArrowLeft className="h-4 w-4 text-[#104A9C]" />
            </Link>
          </LuxuryCard>

          <LuxuryCard className="p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#168B68]/25 bg-[#168B68]/10 px-3 py-1 text-xs font-bold text-[#168B68]">
                <Clock className="h-4 w-4 text-[#168B68]" />
                المتاحون في أقرب موعد
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#08265C]">
                جاهزية فورية للمناسبات القريبة
              </h3>
              <p className="text-xs leading-relaxed text-[#718096]">
                يعرض الفنانين الذين يملكون فترات متاحة (`AVAILABLE`) خلال الأيام السبعة القادمة دون أي تعارض زمني.
              </p>
            </div>
            <Link
              href="/artists?availableOnly=true&sortBy=nearest_available"
              className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 transition"
            >
              <span>البحث عن المتاحين قريباً</span>
              <ArrowLeft className="h-4 w-4 text-[#104A9C]" />
            </Link>
          </LuxuryCard>

          <LuxuryCard className="p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5AD59]/45 bg-[#F0D99E]/25 px-3 py-1 text-xs font-bold text-[#08265C]">
                <BadgeCheck className="h-4 w-4 text-[#D5AD59]" />
                أحدث الفنانين
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#08265C]">
                مواهب ومكاتب منضمة حديثاً
              </h3>
              <p className="text-xs leading-relaxed text-[#718096]">
                يبرز الفنانين المستقلين وفناني المكاتب المعتمدين حديثاً بعد اجتياز مراجعة التوثيق وجودة الأعمال.
              </p>
            </div>
            <Link
              href="/artists?sortBy=newest"
              className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-[#EAF1FC] bg-[#F7F9FD] px-4 py-2 text-xs font-bold text-[#08265C] hover:border-[#104A9C]/40 transition"
            >
              <span>استعراض الأحدث انضماماً</span>
              <ArrowLeft className="h-4 w-4 text-[#104A9C]" />
            </Link>
          </LuxuryCard>
        </div>
      </section>

      {/* 6. عروض مميزة وشفافية التسعير بالريال اليمني */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-royal border border-[#D5AD59]/55 bg-gradient-to-br from-[#08265C] via-[#104A9C] to-[#061B42] p-6 sm:p-10 text-[#FFFFFF] shadow-cardHover">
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
                <div className="rounded-xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 p-3.5">
                  <span className="text-[#EAF1FC]/75">العملة الافتراضية</span>
                  <p className="mt-1 font-display text-base font-extrabold text-[#F0D99E]">
                    الريال اليمني ({formatMoney(100000, 'YER')})
                  </p>
                </div>
                <div className="rounded-xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 p-3.5">
                  <span className="text-[#EAF1FC]/75">العملات القابلة للتحكم</span>
                  <p className="mt-1 font-display text-base font-extrabold text-[#FFFFFF]">
                    YER • SAR • USD • AED
                  </p>
                </div>
                <div className="rounded-xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 p-3.5">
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
                    className="fanan-gold-pill inline-flex min-h-[42px] items-center rounded-full px-5 text-xs font-extrabold text-[#14213D]"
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
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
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
