import { PlaceDetail } from '../models/place-detail';

export function createPlaceDetail(overrides: Partial<PlaceDetail> = {}): PlaceDetail {
  return {
    id: 'place-1',
    code: '1024',
    name: 'صيدلية الحياة',
    englishName: 'Al Hayat Pharmacy',
    publicUrl: 'https://mapmob.app/store/alhayat-pharmacy',
    status: 'active',
    description: 'صيدلية الحياة تقدم مجموعة واسعة من الأدوية.',
    englishDescription: 'Al Hayat Pharmacy offers a wide range of medicines.',
    mainCategory: 'صيدليات',
    subCategory: 'صيدليات',
    images: ['assets/images/place-cover.jpg', 'assets/images/place-shelf.jpg'],
    owner: { name: 'أحمد عبدالله', phone: '096077789', email: 'ahmad@example.com' },
    subscription: {
      plan: { slug: 'golden-plan', name: 'الباقة الذهبية', tone: 'premium' },
      status: 'active',
      renewsAt: '2024-10-24T00:00:00.000Z',
    },
    activity: { addedAt: '2024-10-24T00:00:00.000Z', updatedLabel: 'منذ يومين' },
    contact: {
      phone: '+966 50 123 4567',
      extraPhone: '+966 50 765 4321',
      website: 'https://alhayatpharmacy.com',
      whatsapp: '+966 50 123 4567',
      facebook: 'https://facebook.com/alhayatpharmacy',
      instagram: 'https://instagram.com/alhayatpharmacy',
      telegram: 'https://t.me/alhayatpharmacy',
    },
    socialAccounts: [
      {
        platformKey: 'instagram',
        links: [
          { type: 'page', url: 'https://instagram.com/alhayatpharmacy' },
          { type: 'story', url: 'https://instagram.com/stories/alhayatpharmacy' },
        ],
      },
      {
        platformKey: 'facebook',
        links: [{ type: 'page', url: 'https://facebook.com/alhayatpharmacy' }],
      },
    ],
    location: {
      city: 'طرطوس',
      region: 'المركز',
      address: 'طرطوس ، شارع الثورة، بجانب',
      englishAddress: 'Tartus, Al Thawra Street',
      latitude: 34.889,
      longitude: 35.886,
    },
    workingHours: [
      { days: 'الأحد - الخميس', hours: '09:00 AM - 11:00 PM', isToday: false },
      { days: 'السبت (اليوم)', hours: '10:00 AM - 10:00 PM', isToday: true },
    ],
    hasSavedHours: true,
    products: Array.from({ length: 2 }, (_, index) => ({
      id: `product-${index + 1}`,
      name: 'سيروم تحت العين',
      englishName: 'Under-eye serum',
      price: 200,
      currency: 'SYP',
      imageUrl: 'assets/images/product-facial.jpg',
      isAvailable: true,
      orderUrl: '',
    })),
    offers: Array.from({ length: 3 }, (_, index) => ({
      id: `offer-${index + 1}`,
      title: 'خصم 20 % على جميع المنتجات',
      description: 'خصم خاص لفترة محدودة على كافة أصناف المكملات الغذائية',
      dateRange: '01 - 15 سبتمبر 2026',
      imageUrl: 'assets/images/offer-cosmetics.jpg',
      isActive: true,
    })),
    videos: [
      {
        id: 'video-1',
        url: '',
        posterUrl: 'assets/images/place-cover.jpg',
        duration: '01:24',
      },
    ],
    deliveryLinks: [
      {
        platform: { id: '1', name: 'بي أوردر', latinName: 'BeeOrder', logoUrl: null },
        isEnabled: true,
        storeUrl: 'https://beeorder.sy/store/alhayat-pharma',
      },
      {
        platform: { id: '3', name: 'طلبات', latinName: 'Talabat', logoUrl: null },
        isEnabled: false,
        storeUrl: null,
      },
    ],
    isOpenNow: true,
    ...overrides,
  };
}
