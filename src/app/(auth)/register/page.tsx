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
    <LuxuryCard goldBorder className="w-full max-w-xl overflow-hidden">
      <div className="h-2 w-full bg-gradient-to-r from-[#08265C] via-[#D5AD59] to-[#104A9C]" />
      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-display text-2xl font-extrabold text-[#08265C]">
            إنشاء حساب جديد في FANAN | فنّان
          </h1>
          <p className="text-xs text-[#718096]">
            اختر نوع الحساب المناسب لك للانضمام إلى المنصة.
          </p>
        </div>

        {/* بطاقات اختيار نوع الحساب بالهوية الزرقاء والذهبية */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {roleOptions.map((opt) => {
            const active = accountType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAccountType(opt.id)}
                className={cn(
                  'flex flex-col items-start gap-1 rounded-xl border p-3.5 text-start transition',
                  active
                    ? 'border-[#08265C] bg-[#08265C] text-[#FFFFFF] shadow-sm'
                    : 'border-[#EAF1FC] bg-[#F7F9FD] text-[#14213D] hover:border-[#104A9C]/40'
                )}
              >
                <span className={active ? 'text-[#F0D99E]' : 'text-[#104A9C]'}>
                  {opt.icon}
                </span>
                <span
                  className={cn(
                    'text-xs font-extrabold',
                    active ? 'text-[#FFFFFF]' : 'text-[#08265C]'
                  )}
                >
                  {opt.label}
                </span>
                <span
                  className={cn(
                    'text-[11px]',
                    active ? 'text-[#EAF1FC]/85' : 'text-[#718096]'
                  )}
                >
                  {opt.hint}
                </span>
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

          <LuxuryButton type="submit" variant="gold" className="w-full" pill>
            إنشاء الحساب والمتابعة
          </LuxuryButton>
        </form>

        <p className="border-t border-[#EAF1FC] pt-4 text-center text-xs text-[#718096]">
          لديك حساب بالفعل؟{' '}
          <Link
            href="/login"
            className="font-bold text-[#104A9C] hover:underline"
          >
            تسجيل الدخول
          </Link>
        </p>
      </div>
    </LuxuryCard>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-xl rounded-royal border border-[#EAF1FC] bg-[#FFFFFF] p-8 text-center text-sm text-[#718096] shadow-card">
          جارٍ تجهيز نموذج التسجيل...
        </div>
      }
    >
      <RegisterFormContent />
    </Suspense>
  );
}
