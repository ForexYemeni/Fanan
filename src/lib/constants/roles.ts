export const USER_ROLES = [
  'SUPER_ADMIN',
  'OFFICE_MANAGER',
  'OFFICE_STAFF',
  'ARTIST',
  'CUSTOMER',
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const OFFICE_PERMISSIONS = [
  'MANAGE_ARTISTS',
  'MANAGE_CALENDAR',
  'MANAGE_QUOTES',
  'MANAGE_FINANCE',
  'VIEW_REPORTS',
] as const;

export type OfficePermission = (typeof OFFICE_PERMISSIONS)[number];

export interface RoleMetadata {
  role: UserRole;
  labelAr: string;
  labelEn: string;
  descriptionAr: string;
  portalPath: '/admin' | '/studio' | '/account';
}

export const ROLE_METADATA: Record<UserRole, RoleMetadata> = {
  SUPER_ADMIN: {
    role: 'SUPER_ADMIN',
    labelAr: 'المدير العام للمنصة',
    labelEn: 'Super Admin',
    descriptionAr: 'إدارة شاملة للمنصة، الفنانين، المكاتب، العملات، العمولات، السندات، والنزاعات.',
    portalPath: '/admin',
  },
  OFFICE_MANAGER: {
    role: 'OFFICE_MANAGER',
    labelAr: 'مدير مكتب فني',
    labelEn: 'Office Manager',
    descriptionAr: 'إدارة الفنانين التابعين للمكتب، التقويم، عروض الأسعار، الموظفين، والمستحقات.',
    portalPath: '/studio',
  },
  OFFICE_STAFF: {
    role: 'OFFICE_STAFF',
    labelAr: 'موظف مكتب فني',
    labelEn: 'Office Staff',
    descriptionAr: 'تشغيل مهام المكتب المحددة حسب مصفوفة الصلاحيات الممنوحة من مدير المكتب.',
    portalPath: '/studio',
  },
  ARTIST: {
    role: 'ARTIST',
    labelAr: 'فنان مستقل / موثّق',
    labelEn: 'Artist',
    descriptionAr: 'إدارة الملف الفني، الأسعار، تقويم التوفر، التفاوض، الاتفاقيات، والمستحقات.',
    portalPath: '/studio',
  },
  CUSTOMER: {
    role: 'CUSTOMER',
    labelAr: 'عميل / منظم مناسبة',
    labelEn: 'Customer',
    descriptionAr: 'استكشاف الفنانين، إرسال طلبات الحجز، التفاوض، توقيع الاتفاقيات، ورفع سندات التحويل.',
    portalPath: '/account',
  },
};
