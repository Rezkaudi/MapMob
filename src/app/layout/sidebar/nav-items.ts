import { NavItem } from './nav-item';

// Each page opens on the live server with the grant named here (checked on 9 Dec 2026).

/** The main navigation group, in the order the design lists it. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'الرئيسية', route: '/admin/dashboard', icon: 'home', requiredGrant: 'home.view' },
  {
    label: 'الشركات والمتاجر',
    route: '/admin/places',
    icon: 'places',
    requiredGrant: 'places.view',
  },
  {
    label: 'التصنيفات',
    route: '/admin/categories',
    icon: 'categories',
    requiredGrant: 'categories.view',
  },
  {
    label: 'المحافظات والمناطق',
    route: '/admin/regions',
    icon: 'regions',
    requiredGrant: 'regions.view',
  },
  { label: 'المستخدمون', route: '/admin/users', icon: 'users', requiredGrant: 'users.view' },
  {
    label: 'التقييمات و المراجعات',
    route: '/admin/reviews',
    icon: 'reviews',
    requiredGrant: 'reviews.view',
  },
  { label: 'العروض', route: '/admin/offers', icon: 'offers', requiredGrant: 'offers.view' },
  { label: 'الإعلانات', route: '/admin/ads', icon: 'ads', requiredGrant: 'content.view' },
  { label: 'القصص', route: '/admin/stories', icon: 'play-circle', requiredGrant: 'content.view' },
  {
    label: 'الاشتراكات والباقات',
    route: '/admin/subscriptions',
    icon: 'subscriptions',
    requiredGrant: 'subscriptions.view',
  },
  {
    label: 'المدفوعات',
    route: '/admin/payments',
    icon: 'payments',
    requiredGrant: 'payments.view',
  },
  { label: 'الألعاب', route: '/admin/games', icon: 'games', requiredGrant: 'content.view' },
  {
    label: 'منصات الطلبات و التوصيل',
    route: '/admin/delivery-platforms',
    icon: 'delivery',
    requiredGrant: 'places.view',
  },
  {
    label: 'الإحصائيات و التقارير',
    route: '/admin/reports',
    icon: 'reports',
    requiredGrant: 'reports.view',
  },
  {
    label: 'إدارة المحتوى',
    route: '/admin/content',
    icon: 'content',
    requiredGrant: 'content.view',
  },
];

/** The secondary group below the divider. */
export const SECONDARY_NAV_ITEMS: readonly NavItem[] = [
  {
    label: 'الإشعارات',
    route: '/admin/notifications',
    icon: 'notifications',
    requiredGrant: 'notifications.view',
  },
  {
    label: 'البلاغات',
    route: '/admin/complaints',
    icon: 'complaints',
    requiredGrant: 'reports.view',
  },
  { label: 'الإعدادات', route: '/admin/settings', icon: 'settings' },
];
