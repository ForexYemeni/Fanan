import React from 'react';
import Link from 'next/link';
import {
  BadgeCheck,
  CalendarCheck2,
  FileSignature,
  Handshake,
  MessageSquareLock,
  RefreshCcw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { LuxuryCard, SectionHeading } from '@/components/ui/Card';

export const metadata = {
  title: 'كيف تعمل منصة فنّان',
};

const WORKFLOW_PILLARS = [
  {
    step: '01',
    title: 'استكشاف موثّق وبحث متقدم',
    desc: 'ابحث حسب التصنيف الفني، المدينة، التاريخ التفاعلي، الميزانية بالريال اليمني أو العملات المعتمدة، ومدة العرض.',
    icon: <BadgeCheck className="h-5 w-5 text-[#C6A15B]" />,
  },
  {
    step: '02',
    title: 'معالج الحجز من 8 خطوات وحجز مبدئي محمي',
    desc: 'اختر الفنان، نوع المناسبة، التاريخ والوقت، الموقع، والخدمات الإضافية مع حجز مبدئي يمنع تضارب المواعيد.',
    icon: <CalendarCheck2 className="h-5 w-5 text-[#C6A15B]" />,
  },
  {
    step: '03',
    title: 'نظام التفاوض وعروض الأسعار المتبادلة',
    desc: 'تبادل عروض الأسعار والعروض المضادة بشفافية كاملة مع حفظ السجل التاريخي لكل عرض، ولا يُعتمد السعر إلا بموافقة الطرفين.',
    icon: <Handshake className="h-5 w-5 text-[#C6A15B]" />,
  },
  {
    step: '04',
    title: 'اتفاقية حجز رسمية ومحادثة خاصة معزولة',
    desc: 'توليد اتفاقية موثّقة تحفظ السعر ونسبة العمولة وسياسة الإلغاء، مع محادثة فورية محمية مرتبطة بالحجز فقط.',
    icon: <FileSignature className="h-5 w-5 text-[#C6A15B]" />,
  },
  {
    step: '05',
    title: 'سندات التحويل والرقابة المالية الدقيقة',
    desc: 'رفع سند التحويل من العميل في تخزين خاص آمن، وتأكيد الاستلام من الفنان/المكتب، ومراجعة واعتماد الإدارة قبل التقييد المالي.',
    icon: <Wallet className="h-5 w-5 text-[#238B65]" />,
  },
  {
    step: '06',
    title: 'نظام الفنان البديل للطوارئ (10 خطوات)',
    desc: 'عند أي ظرف طارئ للفنان الأصلي، يقترح النظام بدائل متاحين من نفس التصنيف ولا يُنقل الحجز إلا بموافقة العميل والفنان البديل.',
    icon: <RefreshCcw className="h-5 w-5 text-[#E2C98F]" />,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <SectionHeading
        eyebrow="الدليل التشغيلي والتعاقدي"
        title="كيف تعمل منصة FANAN | فنّان"
        description="دورة تعاقدية ومالية محكمة مصممة لحماية العميل والفنان والمكتب الفني في كل خطوة."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {WORKFLOW_PILLARS.map((item) => (
          <LuxuryCard key={item.step} className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#101010]">
                {item.icon}
              </span>
              <span className="font-display text-2xl font-extrabold text-[#C6A15B]/35">
                {item.step}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F4ED]">
              {item.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#929292]">{item.desc}</p>
          </LuxuryCard>
        ))}
      </div>

      <LuxuryCard goldBorder className="p-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#238B65]">
            <ShieldCheck className="h-4 w-4" />
            <span>الخصوصية والأمان أولاً</span>
          </div>
          <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
            حماية صارمة لبيانات العملاء والمكاتب والفنانين
          </h3>
          <p className="text-xs leading-relaxed text-[#929292]">
            تُدار الصلاحيات عبر خادم المنصة وقاعدة البيانات (`RBAC`)، ولا يمكن لأي مستخدم الاطلاع على محادثات أو سندات أو بيانات مكتب أو حجز لا يخصه.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/book"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#E2C98F] px-5 text-xs font-bold text-[#101010]"
          >
            <MessageSquareLock className="h-4 w-4" />
            معاينة معالج الحجز (8 خطوات)
          </Link>
          <Link
            href="/register"
            className="inline-flex h-11 items-center rounded-xl border border-[#C6A15B]/55 px-5 text-xs font-semibold text-[#E2C98F]"
          >
            إنشاء حساب جديد
          </Link>
        </div>
      </LuxuryCard>
    </div>
  );
}
