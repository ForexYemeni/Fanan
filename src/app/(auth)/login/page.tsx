'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react';
import { loginFormSchema } from '@/lib/validators/auth';
import { LuxuryCard } from '@/components/ui/Card';
import { LuxuryInput } from '@/components/ui/FormControls';
import { LuxuryButton } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';

export default function LoginPage() {
  const { notify } = useToast();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = loginFormSchema.safeParse({ identifier, password });
    if (!parsed.success) {
      const fieldErrors: { identifier?: string; password?: string } = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'identifier' || key === 'password') {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      notify({
        tone: 'error',
        title: 'يرجى التحقق من البيانات المدخلة',
        description: 'تأكد من صحة البريد الإلكتروني أو الهاتف وكلمة المرور.',
      });
      return;
    }

    setErrors({});
    notify({
      tone: 'info',
      title: 'واجهة المصادقة جاهزة للمرحلة الثانية',
      description:
        'سيتم ربط جلسات الدخول المشفرة بقاعدة بيانات PostgreSQL ونظام الصلاحيات RBAC في المرحلة الثانية (PHASE 2).',
    });
  };

  return (
    <LuxuryCard goldBorder className="w-full max-w-md overflow-hidden">
      {/* شريط ملكي علوي أزرق وذهبي */}
      <div className="h-2 w-full bg-gradient-to-r from-[#08265C] via-[#D5AD59] to-[#104A9C]" />
      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D5AD59]/45 bg-[#EAF1FC] text-[#08265C]">
            <LockKeyhole className="h-5 w-5" />
          </span>
          <h1 className="font-display text-2xl font-extrabold text-[#08265C]">
            تسجيل الدخول إلى فنّان
          </h1>
          <p className="text-xs text-[#718096]">
            ادخل إلى حسابك بصلاحياتك المعتمدة (عميل، فنان، مكتب فني، أو إدارة).
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <LuxuryInput
            label="البريد الإلكتروني أو رقم الهاتف"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="name@domain.com أو 770000000"
            error={errors.identifier}
            autoComplete="username"
          />

          <div className="relative">
            <LuxuryInput
              label="كلمة المرور"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              error={errors.password}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'
              }
              className="absolute top-8 end-3 flex h-8 w-8 items-center justify-center rounded-lg text-[#718096] hover:text-[#08265C]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          <LuxuryButton type="submit" variant="navy" className="w-full" pill>
            تسجيل الدخول الآمن
          </LuxuryButton>
        </form>

        <div className="border-t border-[#EAF1FC] pt-4 text-center space-y-3">
          <p className="text-xs text-[#718096]">
            ليس لديك حساب بعد؟{' '}
            <Link
              href="/register"
              className="font-bold text-[#104A9C] hover:underline"
            >
              إنشاء حساب جديد
            </Link>
          </p>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#718096]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#168B68]" />
            جلسات محمية بتشفير خادمي ورقابة صلاحيات RBAC
          </p>
        </div>
      </div>
    </LuxuryCard>
  );
}
