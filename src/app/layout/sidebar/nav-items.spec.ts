import { NAV_ITEMS, SECONDARY_NAV_ITEMS } from './nav-items';

describe('nav items', () => {
  it('lists the main group in the order of the latest design', () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual([
      'الرئيسية',
      'الشركات والمتاجر',
      'التصنيفات',
      'المحافظات والمناطق',
      'المستخدمون',
      'التقييمات و المراجعات',
      'العروض',
      'الإعلانات',
      'القصص',
      'الاشتراكات والباقات',
      'المدفوعات',
      'الألعاب',
      'منصات الطلبات و التوصيل',
      'الإحصائيات و التقارير',
      'إدارة المحتوى',
    ]);
  });

  it('links content management to its own page with its own icon', () => {
    expect(NAV_ITEMS.at(-1)).toEqual({
      label: 'إدارة المحتوى',
      route: '/admin/content',
      icon: 'content',
      requiredGrant: 'content.view',
    });
  });

  it('links the stories to their page with the play icon, right after the ads', () => {
    const adsIndex = NAV_ITEMS.findIndex((item) => item.route === '/admin/ads');

    expect(NAV_ITEMS[adsIndex + 1]).toEqual({
      label: 'القصص',
      route: '/admin/stories',
      icon: 'play-circle',
      requiredGrant: 'content.view',
    });
  });

  it('links the delivery platforms to their page with the truck icon', () => {
    expect(NAV_ITEMS.find((item) => item.route === '/admin/delivery-platforms')).toEqual({
      label: 'منصات الطلبات و التوصيل',
      route: '/admin/delivery-platforms',
      icon: 'delivery',
      requiredGrant: 'places.view',
    });
  });

  it('lists the secondary group in the order of the latest design', () => {
    expect(SECONDARY_NAV_ITEMS.map((item) => item.label)).toEqual([
      'الإشعارات',
      'البلاغات',
      'الإعدادات',
    ]);
  });

  it('links the games to their page with the controller icon, right after the payments', () => {
    const paymentsIndex = NAV_ITEMS.findIndex((item) => item.route === '/admin/payments');

    expect(NAV_ITEMS[paymentsIndex + 1]).toEqual({
      label: 'الألعاب',
      route: '/admin/games',
      icon: 'games',
      requiredGrant: 'content.view',
    });
  });

  // Found on the live server on 9 Dec 2026: each route opens with the grant named here.
  it('names the server permission that opens each page', () => {
    expect(
      [...NAV_ITEMS, ...SECONDARY_NAV_ITEMS].map((item) => [item.route, item.requiredGrant]),
    ).toEqual([
      ['/admin/dashboard', 'home.view'],
      ['/admin/places', 'places.view'],
      ['/admin/categories', 'categories.view'],
      ['/admin/regions', 'regions.view'],
      ['/admin/users', 'users.view'],
      ['/admin/reviews', 'reviews.view'],
      ['/admin/offers', 'offers.view'],
      ['/admin/ads', 'content.view'],
      ['/admin/stories', 'content.view'],
      ['/admin/subscriptions', 'subscriptions.view'],
      ['/admin/payments', 'payments.view'],
      ['/admin/games', 'content.view'],
      ['/admin/delivery-platforms', 'places.view'],
      ['/admin/reports', 'reports.view'],
      ['/admin/content', 'content.view'],
      ['/admin/notifications', 'notifications.view'],
      ['/admin/complaints', 'reports.view'],
      ['/admin/settings', undefined],
    ]);
  });
});
