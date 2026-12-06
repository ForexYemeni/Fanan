import { z } from 'zod';

export const loginFormSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(3, 'يرجى إدخال البريد الإلكتروني أو رقم الهاتف بشكل صحيح'),
  password: z
    .string()
    .min(8, 'كلمة المرور يجب ألا تقل عن 8 أحرف'),
});

export const registerFormSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, 'الاسم الكامل يجب ألا يقل عن 3 أحرف')
      .max(100, 'الاسم الكامل طويل جداً'),
    email: z
      .string()
      .trim()
      .email('صيغة البريد الإلكتروني غير صحيحة'),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9]{8,15}$/, 'يرجى إدخال رقم هاتف صحيح (مثال: 770000000 أو +967770000000)'),
    accountType: z.enum(['CUSTOMER', 'ARTIST', 'OFFICE_MANAGER']),
    city: z.string().trim().min(2, 'يرجى اختيار المدينة'),
    password: z
      .string()
      .min(8, 'كلمة المرور يجب ألا تقل عن 8 أحرف')
      .regex(/[A-Za-z]/, 'يجب أن تحتوي كلمة المرور على حرف واحد على الأقل')
      .regex(/[0-9]/, 'يجب أن تحتوي كلمة المرور على رقم واحد على الأقل'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'تأكيد كلمة المرور غير مطابق',
  });

export type LoginFormInput = z.infer<typeof loginFormSchema>;
export type RegisterFormInput = z.infer<typeof registerFormSchema>;
