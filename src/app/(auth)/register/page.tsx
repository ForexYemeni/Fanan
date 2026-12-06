'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Building2, Music, User } from 'lucide-react';
import { YEMEN_AND_REGIONAL_CITIES } from '@/lib/constants/cities';
import { registerFormSchema } from '@/lib/validators/auth';
import { LuxuryCard } from '@/components/ui/Card';
import { LuxuryInput, LuxurySelect } from '@/components/ui/FormControls';
import { LuxuryButton } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';
import { cn } from '@/lib/utils/cn';

type RegisterRole = 'CUSTOMER' | 'ARTIST' | 'OFFICE_MANAGER';

function RegisterFormContent() {
  const searchParams = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const defaultRole: RegisterRole =
    initialRoleParam === 'ARTIST' || initialRoleParam === 'OFFICE_MANAGER'
      ? initialRoleParam
      : 'CUSTOMER';

  const { notify } = useToast();
  const [accountType, setAccountType] = useState<RegisterRole>(defaultRole);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<string>(YEMEN_AND_REGIONAL_CITIES[0].slug);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = registerFormSchema.safeParse({
      fullName,
      email,
      phone,
      accountType,
      city,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? '');
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      notify({
        tone: 'error',
        title: 'يرجى تصحيح الحقول المطلوبة',
        description: 'تحقق من البيانات المدخلة وتطابق كلمة المرور.',
      });
      return;
    }

    setErrors({});
    notify({
      tone: 'info',
      title: 'تم التحقق من نموذج التسجيل بنجاح',
      description:
        'سيتم تفعيل حفظ الحسابات المشفرة في PostgreSQL وإنشاء الجلسة المحمية في المرحلة الثانية (PHASE 2).',
    });
  };

  const roleOptions: Array<{
    id: RegisterRole;
    label: string;
    hint: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'CUSTOMER',
      label: 'عميل / منظم مناسبة',
      hint: 'لحجز الفنانين والخدمات',
      icon: <User className="h-4 w-4" />,
    },
    {
      id: 'ARTIST',
      label: 'فنان مستقل',
      hint: 'لإدارة ملفك وحجوزاتك',
      icon: <Music className="h-4 w-4" />,
    },
    {
      id: 'OFFICE_MANAGER',
      label: 'مدير مكتب فني',
      hint: 'لإدارة عدة فنانين وموظفين',
      icon: <Building2 className="h-4 w-4" />,
    },
  ];

  return (
    <LuxuryCard goldBorder className="w-full max-w-xl p-7 sm:p-8 space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="font-display text-2xl font-bold text-[#F7F4ED]">
          إنشاء حساب جديد في FANAN | فنّان
        </h1>
        <p className="text-xs text-[#929292]">
          اختر نوع الحساب المناسب لك للانضمام إلى المنصة.
        </p>
      </div>

      {/* اختيار نوع الحساب */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {roleOptions.map((opt) => {
          const active = accountType === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAccountType(opt.id)}
              className={cn(
                'flex flex-col items-start gap-1 rounded-xl border p-3 text-start transition',
                active
                  ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#F7F4ED]'
                  : 'border-[#F7F4ED]/10 bg-[#101010] text-[#929292] hover:border-[#C6A15B]/40'
              )}
            >
              <span className="text-[#C6A15B]">{opt.icon}</span>
              <span className="text-xs font-bold text-[#F7F4ED]">{opt.label}</span>
              <span className="text-[11px] text-[#929292]">{opt.hint}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LuxuryInput
            label={
              accountType === 'ARTIST'
                ? 'الاسم الكامل / الاسم الفني'
                : accountType === 'OFFICE_MANAGER'
                ? 'اسم مدير المكتب الفني'
                : 'الاسم الكامل'
            }
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="أدخل الاسم الثلاثي"
            error={errors.fullName}
          />
          <LuxurySelect
            label="المدينة"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            error={errors.city}
          >
            {YEMEN_AND_REGIONAL_CITIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.nameAr}
              </option>
            ))}
          </LuxurySelect>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LuxuryInput
            label="البريد الإلكتروني"
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            error={errors.email}
          />
          <LuxuryInput
            label="رقم الهاتف للتواصل"
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+967770000000"
            error={errors.phone}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LuxuryInput
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="8 أحرف على الأقل (أحرف وأرقام)"
            error={errors.password}
          />
          <LuxuryInput
            label="تأكيد كلمة المرور"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="أعد كتابة كلمة المرور"
            error={errors.confirmPassword}
          />
        </div>

        <LuxuryButton type="submit" variant="gold" className="w-full">
          إنشاء الحساب والمتابعة
        </LuxuryButton>
      </form>

      <p className="border-t border-[#F7F4ED]/10 pt-4 text-center text-xs text-[#929292]">
        لديك حساب بالفعل؟{' '}
        <Link
          href="/login"
          className="font-semibold text-[#E2C98F] hover:underline"
        >
          تسجيل الدخول
        </Link>
      </p>
    </LuxuryCard>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-xl rounded-royal border border-[#F7F4ED]/10 bg-[#191919] p-8 text-center text-sm text-[#929292]">
          جارٍ تجهيز نموذج التسجيل...
        </div>
      }
    >
      <RegisterFormContent />
    </Suspense>
  );
}
