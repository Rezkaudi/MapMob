import { DeliveryLink } from '../../../shared/models/delivery-link';
import { LIVE_GOLD_PLAN } from '../../../shared/testing/live-plan-fixture';
import { toPlaceDetail } from './live-place-detail-mapping';
import { LivePlaceDetail } from './live-place-detail';

// Sunday 11 October 2026, 10:00 UTC.
const NOW = new Date('2026-10-11T10:00:00Z');

const LIVE_DETAIL: LivePlaceDetail = {
  id: '1',
  code: 'PL-0001',
  name: 'متجر دمشق',
  publicUrl: null,
  status: 'inactive',
  description: null,
  logoUrl: null,
  mainCategory: { id: '1', name: 'مطاعم' },
  subCategory: null,
  isOpenNow: true,
  owner: { name: 'عبيدة', phone: '0999', email: 'obeida@example.com' },
  contact: {
    phone: '0935',
    extraPhone: null,
    website: 'https://happy.com',
    whatsapp: null,
    facebook: null,
    instagram: null,
    telegram: null,
  },
  location: {
    governorate: { id: '1', name: 'دمشق' },
    area: { id: '1', name: 'داريا' },
    address: 'شارع الجمهورية',
    latitude: 34.859,
    longitude: 35.8836,
  },
  workingHours: [
    { day: 0, isOpen: true, openTime: '09:00', closeTime: '18:00' },
    { day: 1, isOpen: false, openTime: null, closeTime: null },
  ],
  subscription: {
    plan: { id: '1', name: 'الذهبية', slug: 'golden-plan' },
    status: 'active',
    startsOn: '2026-10-04',
    endsOn: '2026-11-03',
  },
  images: [{ id: '1', url: 'https://api.test/1.jpg' }],
  videos: [{ id: '5', url: 'https://api.test/5.mp4', posterUrl: null, duration: null }],
  products: [
    {
      id: '1',
      name: 'لحمة',
      price: 100,
      currency: 'SYP',
      imageUrl: null,
      isAvailable: false,
      orderUrl: null,
    },
  ],
  offers: [
    {
      id: '1',
      title: 'خصم',
      description: null,
      startsOn: '2026-09-22',
      endsOn: '2026-12-22',
      status: 'active',
      imageUrl: null,
    },
  ],
  createdAt: '2026-10-03T19:59:36+00:00',
  updatedAt: '2026-10-09T10:00:00+00:00',
};

const DELIVERY_LINKS: readonly DeliveryLink[] = [
  {
    platform: { id: '1', name: 'tawseel', latinName: 'tawseel', logoUrl: null },
    isEnabled: true,
    storeUrl: 'https://tawseel.com',
  },
];

describe('toPlaceDetail', () => {
  const detail = toPlaceDetail(LIVE_DETAIL, NOW, [LIVE_GOLD_PLAN], DELIVERY_LINKS);

  it('keeps the plain fields and fills missing text with empty strings', () => {
    expect(detail.id).toBe('1');
    expect(detail.status).toBe('suspended');
    expect(detail.description).toBe('');
    expect(detail.publicUrl).toBe('');
    expect(detail.mainCategory).toBe('مطاعم');
    expect(detail.subCategory).toBe('');
    expect(detail.owner).toEqual({ name: 'عبيدة', phone: '0999', email: 'obeida@example.com' });
    expect(detail.contact.whatsapp).toBe('');
    expect(detail.location).toEqual({
      city: 'دمشق',
      region: 'داريا',
      address: 'شارع الجمهورية',
      englishAddress: '',
      latitude: 34.859,
      longitude: 35.8836,
    });
    expect(detail.isOpenNow).toBe(true);
  });

  it('reads the English name, address and description from translations, else leaves them empty', () => {
    expect(detail.englishName).toBe('');
    const translations = {
      name: { ar: 'مطعم', en: 'Restaurant' },
      address: { ar: 'شارع', en: 'Street' },
      description: { ar: 'وصف', en: 'About' },
    };

    const translated = toPlaceDetail({ ...LIVE_DETAIL, translations }, NOW, [], []);

    expect(translated.englishName).toBe('Restaurant');
    expect(translated.location.englishAddress).toBe('Street');
    expect(translated.englishDescription).toBe('About');
  });

  it('reads the social cards from the saved links, else from the single contact fields', () => {
    const socialLinks = [
      { platform: 'telegram', type: 'post', url: 'https://t.me/happy/9', sortOrder: 0 },
    ];
    const contact = { ...LIVE_DETAIL.contact!, whatsapp: '0935' };

    expect(toPlaceDetail({ ...LIVE_DETAIL, socialLinks }, NOW, [], []).socialAccounts).toEqual([
      { platformKey: 'telegram', links: [{ type: 'post', url: 'https://t.me/happy/9' }] },
    ]);
    expect(toPlaceDetail({ ...LIVE_DETAIL, contact }, NOW, [], []).socialAccounts).toEqual([
      { platformKey: 'whatsapp', links: [{ type: 'page', url: 'https://wa.me/0935' }] },
    ]);
  });

  it('leaves the owner email empty while the server sends none', () => {
    const owner = { name: 'عبيدة', phone: '0999', extraPhone: null };
    const withoutEmail = toPlaceDetail({ ...LIVE_DETAIL, owner }, NOW, [LIVE_GOLD_PLAN], []);

    expect(withoutEmail.owner.email).toBe('');
  });

  it('lists only the open days, day 0 being Sunday, and marks today', () => {
    expect(detail.workingHours).toEqual([
      { days: 'الأحد (اليوم)', hours: '09:00 - 18:00', isToday: true },
    ]);
  });

  it('says the place has saved hours when the server sends its days, even all closed', () => {
    const allClosed = toPlaceDetail(
      {
        ...LIVE_DETAIL,
        workingHours: [{ day: 0, isOpen: false, openTime: '09:00', closeTime: '18:00' }],
      },
      NOW,
      [LIVE_GOLD_PLAN],
      [],
    );
    const noDays = toPlaceDetail({ ...LIVE_DETAIL, workingHours: [] }, NOW, [LIVE_GOLD_PLAN], []);

    expect(allClosed.workingHours).toEqual([]);
    expect(allClosed.hasSavedHours).toBe(true);
    expect(noDays.hasSavedHours).toBe(false);
  });

  it('reads the subscription plan and when it ends', () => {
    expect(detail.subscription).toEqual({
      plan: { slug: 'golden-plan', name: 'الباقة الذهبية', tone: 'premium' },
      status: 'active',
      renewsAt: '2026-11-03',
    });
  });

  it('gives a free plan with no end date when the place has no subscription', () => {
    expect(
      toPlaceDetail({ ...LIVE_DETAIL, subscription: null }, NOW, [LIVE_GOLD_PLAN], []).subscription,
    ).toEqual({
      plan: { slug: 'free', name: 'مجانية', tone: 'free' },
      status: 'suspended',
      renewsAt: '',
    });
  });

  it('turns the media, products, offers and delivery links into the page shapes', () => {
    expect(detail.images).toEqual(['https://api.test/1.jpg']);
    expect(detail.videos).toEqual([
      { id: '5', url: 'https://api.test/5.mp4', posterUrl: '', duration: '' },
    ]);
    expect(detail.products).toEqual([
      {
        id: '1',
        name: 'لحمة',
        englishName: '',
        price: 100,
        currency: 'SYP',
        imageUrl: '',
        isAvailable: false,
        orderUrl: '',
      },
    ]);
    expect(detail.offers).toEqual([
      {
        id: '1',
        title: 'خصم',
        description: '',
        dateRange: '22 سبتمبر 2026 - 22 ديسمبر 2026',
        imageUrl: '',
        isActive: true,
      },
    ]);
    expect(detail.deliveryLinks).toBe(DELIVERY_LINKS);
  });

  it('says when the place was added and how long ago it changed', () => {
    expect(detail.activity).toEqual({
      addedAt: '2026-10-03T19:59:36+00:00',
      updatedLabel: 'منذ يومين',
    });
  });

  it('reads the video length the server sends in seconds', () => {
    const videos = [
      { id: '5', url: 'https://api.test/5.mp4', durationSeconds: 84, duration: null },
    ];

    expect(toPlaceDetail({ ...LIVE_DETAIL, videos }, NOW, [], []).videos[0].duration).toBe('01:24');
  });
});
