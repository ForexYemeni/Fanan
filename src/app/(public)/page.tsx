import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  Crown,
  FileSignature,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { BRAND } from '@/lib/constants/design-tokens';
import { getMarketplaceHomeSnapshot } from '@/server/services/marketplace-preview.service';
import { formatMoney } from '@/lib/currency';
import { AdvancedSearchBar } from '@/components/marketplace/AdvancedSearchBar';
import { ArtistCard } from '@/components/marketplace/ArtistCard';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import { LuxuryCard, SectionHeading } from '@/components/ui/Card';
import { LuxuryEmptyState } from '@/components/ui/EmptyState';

export default async function HomePage() {
  const snapshot = await getMarketplaceHomeSnapshot();

  return (
    <div className="space-y-24 pb-24">
      {/* 1. HERO SECTION فاخر */}
      <section className="relative overflow-hidden border-b border-[#C6A15B]/20 pt-10 pb-16 sm:pt-16 sm:pb-24">
        {/* خلفية المسرح الملكي عالية الجودة مع تدرج داكن متقن */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-royal-stage.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/80 via-[#101010]/85 to-[#101010]" />
          <div className="absolute inset-0 bg-royal-vignette" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#191919]/90 px-4 py-1.5 text-xs font-semibold text-[#E2C98F] shadow-subtle">
              <Crown className="h-3.5 w-3.5 text-[#C6A15B]" />
              المنصة الملكية لحجز الفنانين والمواهب وتنظيم المناسبات
            </span>

            <h1 className="font-display text-4xl font-extrabold leading-[1.2] tracking-tight text-[#F7F4ED] sm:text-5xl lg:text-6xl">
              <span className="block text-[#E2C98F]">FANAN | فنّان</span>
              <span className="mt-2 block text-2xl sm:text-4xl font-bold text-[#F7F4ED]">
                {BRAND.sloganAr}
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#929292] sm:text-lg">
              احجز نخبة المطربين، عازفي العود والأورج، الفرق الموسيقية، وخدمات التصوير والصوتيات وتنظيم المناسبات عبر تعاقد رسمي موثّق، وتقويم ذكي يمنع تضارب المواعيد، وتسعير مرن بالريال اليمني والعملات المعتمدة.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/artists"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#C6A15B] via-[#E2C98F] to-[#C6A15B] px-6 text-sm font-bold text-[#101010] shadow-goldGlow transition hover:brightness-105"
              >
                <span>استكشف الفنانين والخدمات</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/register?role=ARTIST"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#C6A15B]/55 bg-[#191919]/85 px-6 text-sm font-semibold text-[#E2C98F] transition hover:bg-[#C6A15B]/12"
              >
                <UserPlus className="h-4 w-4 text-[#C6A15B]" />
                <span>سجّل كفنان أو مكتب فني</span>
              </Link>
            </div>

            {/* مؤشرات الثقة المؤسسية */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {[
                {
                  icon: <BadgeCheck className="h-4 w-4 text-[#238B65]" />,
                  label: 'فنانون ومكاتب موثّقة',
                },
                {
                  icon: <CalendarClock className="h-4 w-4 text-[#C6A15B]" />,
                  label: 'منع تضارب المواعيد',
                },
                {
                  icon: <FileSignature className="h-4 w-4 text-[#E2C98F]" />,
                  label: 'اتفاقيات حجز ملزمة',
                },
                {
                  icon: <RefreshCcw className="h-4 w-4 text-[#C6A15B]" />,
                  label: 'ضمان الفنان البديل للطوارئ',
                },
              ].map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-center gap-2 rounded-xl border border-[#F7F4ED]/10 bg-[#191919]/85 px-3 py-2.5 text-xs text-[#F7F4ED]/90"
                >
                  {pillar.icon}
                  <span>{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. محرك البحث المتقدم */}
          <div className="mt-10">
            <AdvancedSearchBar initialCurrency={snapshot.defaultCurrency} />
          </div>
        </div>
      </section>

      {/* 3. التصنيفات الفنية العشرة */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <SectionHeading
          eyebrow="التصنيفات المعتمدة"
          title="تصفح حسب نوع الفن أو الخدمة الاحترافية"
          description="عشرة قطاعات فنية وتنظيمية متكاملة قابلة للتوسع والإدارة الديناميكية من لوحة الإدارة العامة."
          action={
            <Link
              href="/artists"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E2C98F] hover:text-[#C6A15B]"
            >
              <span>عرض جميع التصنيفات</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {snapshot.categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/artists?category=${cat.slug}`}
              className="group rounded-royal border border-[#F7F4ED]/10 bg-[#191919] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B]/55 hover:shadow-luxury"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A15B]/30 bg-[#101010] transition-colors group-hover:border-[#C6A15B]">
                <CategoryIcon iconKey={cat.iconKey} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#F7F4ED] group-hover:text-[#E2C98F]">
                {cat.nameAr}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#929292]">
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
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E2C98F] hover:text-[#C6A15B]"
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
                className="inline-flex h-10 items-center rounded-xl border border-[#C6A15B]/60 px-5 text-xs font-semibold text-[#E2C98F] hover:bg-[#C6A15B] hover:text-[#101010] transition"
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* الأكثر طلباً */}
          <LuxuryCard className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#C6A15B]/35 bg-[#101010] px-3 py-1.5 text-xs font-semibold text-[#E2C98F]">
                <TrendingUp className="h-4 w-4 text-[#C6A15B]" />
                الأكثر طلباً
              </div>
              <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
                الأعلى إكمالاً للحجوزات المؤكدة
              </h3>
              <p className="text-xs leading-relaxed text-[#929292]">
                يُرتّب هذا القسم الفنانين تلقائياً وفق عدد الحجوزات المكتملة ومعدل التقييم الفعلي بعد كل مناسبة.
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[#F7F4ED]/12 bg-[#101010]/70 p-4 text-xs text-[#929292]">
              لا توجد حجوزات مكتملة مسجلة بعد — يبدأ الترتيب تلقائياً مع أول حجز مؤكد.
            </div>
            <Link
              href="/artists?sortBy=most_requested"
              className="inline-flex items-center justify-between rounded-xl border border-[#C6A15B]/40 px-4 py-2.5 text-xs font-semibold text-[#E2C98F] hover:bg-[#C6A15B]/15 transition"
            >
              <span>تصفح حسب الأكثر طلباً</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </LuxuryCard>

          {/* المتاحون في أقرب موعد */}
          <LuxuryCard className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#238B65]/45 bg-[#101010] px-3 py-1.5 text-xs font-semibold text-[#F7F4ED]">
                <Clock className="h-4 w-4 text-[#238B65]" />
                المتاحون في أقرب موعد
              </div>
              <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
                جاهزية فورية للمناسبات القريبة
              </h3>
              <p className="text-xs leading-relaxed text-[#929292]">
                يعرض الفنانين الذين يملكون فترات متاحة (`AVAILABLE`) خلال الأيام السبعة القادمة دون أي تعارض زمني.
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[#F7F4ED]/12 bg-[#101010]/70 p-4 text-xs text-[#929292]">
              استخدم فلتر التاريخ التفاعلي للتحقق الفوري من توفر الفنانين في يوم مناسبتك.
            </div>
            <Link
              href="/artists?availableOnly=true&sortBy=nearest_available"
              className="inline-flex items-center justify-between rounded-xl border border-[#C6A15B]/40 px-4 py-2.5 text-xs font-semibold text-[#E2C98F] hover:bg-[#C6A15B]/15 transition"
            >
              <span>البحث عن المتاحين قريباً</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </LuxuryCard>

          {/* أحدث الفنانين */}
          <LuxuryCard className="p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#C6A15B]/35 bg-[#101010] px-3 py-1.5 text-xs font-semibold text-[#E2C98F]">
                <BadgeCheck className="h-4 w-4 text-[#C6A15B]" />
                أحدث الفنانين
              </div>
              <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
                مواهب ومكاتب منضمة حديثاً
              </h3>
              <p className="text-xs leading-relaxed text-[#929292]">
                يبرز الفنانين المستقلين وفناني المكاتب المعتمدين حديثاً بعد اجتياز مراجعة التوثيق وجودة الأعمال.
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[#F7F4ED]/12 bg-[#101010]/70 p-4 text-xs text-[#929292]">
              بانتظار اعتماد الدفعة الأولى من ملفات الفنانين في بوابة التوثيق.
            </div>
            <Link
              href="/artists?sortBy=newest"
              className="inline-flex items-center justify-between rounded-xl border border-[#C6A15B]/40 px-4 py-2.5 text-xs font-semibold text-[#E2C98F] hover:bg-[#C6A15B]/15 transition"
            >
              <span>استعراض الأحدث انضماماً</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </LuxuryCard>
        </div>
      </section>

      {/* 6. عروض مميزة + شفافية النظام المالي بالريال اليمني */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryCard goldBorder className="overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#C6A15B]">
                <Wallet className="h-4 w-4" />
                عروض مميزة ونظام تسعير شفاف
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F7F4ED] sm:text-3xl">
                باقات المناسبات وعروض الأسعار بالريال اليمني والعملات المعتمدة
              </h2>
              <p className="text-sm leading-relaxed text-[#929292]">
                تتيح منصة فنّان التفاوض المباشر الموثّق بين العميل والفنان أو المكتب الفني، مع تثبيت السعر النهائي ونسبة العمولة في اتفاقية رسمية غير قابلة للتلاعب، ومراجعة دقيقة لسندات التحويل قبل الاعتماد.
              </p>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 text-xs">
                <div className="rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-3.5">
                  <span className="text-[#929292]">العملة الافتراضية</span>
                  <p className="mt-1 font-display text-base font-bold text-[#E2C98F]">
                    الريال اليمني ({formatMoney(100000, 'YER')})
                  </p>
                </div>
                <div className="rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-3.5">
                  <span className="text-[#929292]">العملات القابلة للتحكم</span>
                  <p className="mt-1 font-display text-base font-bold text-[#F7F4ED]">
                    YER • SAR • USD • AED
                  </p>
                </div>
                <div className="rounded-xl border border-[#F7F4ED]/10 bg-[#101010] p-3.5">
                  <span className="text-[#929292]">نسبة عمولة المنصة</span>
                  <p className="mt-1 font-display text-base font-bold text-[#238B65]">
                    {snapshot.defaultCommissionPercent}% (قابلة للتخصيص لكل فنان)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              {snapshot.specialOffers.length > 0 ? (
                <div className="space-y-3">
                  {snapshot.specialOffers.map((offer) => (
                    <div
                      key={offer.id}
                      className="rounded-xl border border-[#C6A15B]/35 bg-[#101010] p-4"
                    >
                      <p className="font-display font-bold text-[#F7F4ED]">
                        {offer.titleAr}
                      </p>
                      <p className="text-xs text-[#E2C98F]">
                        {formatMoney(offer.priceAmount, offer.currencyCode)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-royal border border-[#C6A15B]/25 bg-[#101010] p-6 space-y-4">
                  <h3 className="font-display text-lg font-bold text-[#E2C98F]">
                    العروض الموسمية وباقات المكاتب
                  </h3>
                  <p className="text-xs leading-relaxed text-[#929292]">
                    لا توجد عروض ترويجية منشورة حالياً. يمكن للفنانين ومديري المكاتب نشر باقات المناسبات الخاصة (زفاف، أمسيات، مؤتمرات) من داخل استوديو الفنان والمكتب.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href="/book"
                      className="inline-flex h-10 items-center rounded-xl bg-[#C6A15B] px-4 text-xs font-bold text-[#101010] hover:bg-[#E2C98F] transition"
                    >
                      بدء معالج طلب حجز
                    </Link>
                    <Link
                      href="/how-it-works"
                      className="inline-flex h-10 items-center rounded-xl border border-[#F7F4ED]/15 px-4 text-xs font-medium text-[#F7F4ED] hover:border-[#C6A15B]/50 transition"
                    >
                      تفاصيل التفاوض والسندات
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </LuxuryCard>
      </section>

      {/* 7. آراء العملاء الموثّقة (مع حماية الخصوصية) */}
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
                  <span className="font-semibold text-sm text-[#F7F4ED]">
                    {review.displayInitialsAr}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#C6A15B]">
                    <Star className="h-3.5 w-3.5 fill-[#C6A15B]" />
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#929292]">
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
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#238B65]/40 bg-[#101010] px-4 py-2 text-xs text-[#F7F4ED]">
                <CheckCircle2 className="h-4 w-4 text-[#238B65]" />
                <span>تقييمات حقيقية 100% خالية من الشهادات الوهمية</span>
              </div>
            }
          />
        )}
      </section>
    </div>
  );
}
