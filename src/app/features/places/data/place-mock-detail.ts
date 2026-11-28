import { PlaceSocialAccount } from '../models/place-social-account';
import { DeliveryLink } from '../../../shared/models/delivery-link';
import { Place } from '../models/place';
import { PlaceDetail } from '../models/place-detail';
import { PlaceOffer } from '../models/place-offer';
import { PlaceProduct } from '../models/place-product';
import { PlaceVideo } from '../models/place-video';

const DESCRIPTION =
  'صيدلية الحياة تقدم مجموعة واسعة من الأدوية والمستلزمات الطبية ومنتجات العناية الشخصية والتجميل. ' +
  'نحرص على تقديم أفضل خدمة صيدلانية مع استشارات طبية متخصصة من قبل صيادلة مؤهلين.';

const IMAGES = 'assets/images';
const SUB_CATEGORY = 'خدمات عامة';
const REGION = 'المركز';
const ENGLISH_DESCRIPTION = 'Al Hayat Pharmacy offers a wide range of medicines and care products.';
const ENGLISH_ADDRESS = 'Al Thawra Street, next to the public garden';
const ADDRESS = 'شارع الثورة، بجانب الحديقة العامة';

const WORKING_HOURS = [
  { days: 'الأحد - الخميس', hours: '09:00 AM - 11:00 PM', isToday: false },
  { days: 'الجمعة', hours: '04:00 PM - 11:00 PM', isToday: false },
  { days: 'السبت (اليوم)', hours: '10:00 AM - 10:00 PM', isToday: true },
];

/** The two rows the place-detail design draws in the products table. */
const PRODUCT_COUNT = 2;
const OFFER_COUNT = 3;

const PRODUCTS: readonly PlaceProduct[] = Array.from({ length: PRODUCT_COUNT }, (_, index) => ({
  id: `product-${index + 1}`,
  name: 'سيروم تحت العين',
  englishName: 'Under-eye serum',
  price: 200,
  currency: 'SYP',
  imageUrl: `${IMAGES}/product-facial.jpg`,
  isAvailable: true,
  orderUrl: '',
}));

const OFFERS: readonly PlaceOffer[] = Array.from({ length: OFFER_COUNT }, (_, index) => ({
  id: `offer-${index + 1}`,
  title: 'خصم 20 % على جميع المنتجات',
  description: 'خصم خاص لفترة محدودة على كافة أصناف المكملات الغذائية',
  dateRange: '01 - 15 سبتمبر 2026',
  imageUrl: `${IMAGES}/offer-cosmetics.jpg`,
  isActive: true,
}));

const GALLERY: readonly string[] = [
  `${IMAGES}/place-cover.jpg`,
  `${IMAGES}/place-shelf.jpg`,
  `${IMAGES}/place-pills.jpg`,
];

const VIDEOS: readonly PlaceVideo[] = [
  { id: 'video-1', url: '', posterUrl: `${IMAGES}/place-cover.jpg`, duration: '01:24' },
];

/** BeeOrder and Talabat switched on, YallaGo listed but off, as the place frames show. */
const DELIVERY_LINKS: readonly DeliveryLink[] = [
  {
    platform: { id: '1', name: 'بي أوردر', latinName: 'BeeOrder', logoUrl: null },
    isEnabled: true,
    storeUrl: 'https://beeorder.sy/store/alhayat-pharma',
  },
  {
    platform: { id: '3', name: 'طلبات', latinName: 'Talabat', logoUrl: null },
    isEnabled: true,
    storeUrl: 'https://www.talabat.com/syria/alhayat-pharmacy',
  },
  {
    platform: { id: '2', name: 'يلا غو دليفري', latinName: 'YallaGo', logoUrl: null },
    isEnabled: false,
    storeUrl: null,
  },
];

/** The three cards the add-place design draws, filled in. */
const SOCIAL_ACCOUNTS: readonly PlaceSocialAccount[] = [
  {
    platformKey: 'instagram',
    links: [{ type: 'page', url: 'https://instagram.com/alhayatpharmacy' }],
  },
  {
    platformKey: 'facebook',
    links: [{ type: 'page', url: 'https://facebook.com/alhayatpharmacy' }],
  },
  {
    platformKey: 'whatsapp',
    links: [{ type: 'page', url: 'https://wa.me/966501234567' }],
  },
];

export function buildMockPlaceDetail(place: Place): PlaceDetail {
  return {
    id: place.id,
    code: place.code,
    name: place.name,
    englishName: '',
    publicUrl: place.publicUrl,
    status: place.status,
    description: DESCRIPTION,
    englishDescription: ENGLISH_DESCRIPTION,
    mainCategory: place.category,
    subCategory: SUB_CATEGORY,
    images: GALLERY,
    owner: { name: 'أحمد عبدالله', phone: '096077789', email: 'ahmad@example.com' },
    subscription: {
      package: place.package,
      status: place.status,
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
    socialAccounts: SOCIAL_ACCOUNTS,
    location: {
      city: place.city,
      region: REGION,
      address: ADDRESS,
      englishAddress: ENGLISH_ADDRESS,
      latitude: 34.889,
      longitude: 35.886,
    },
    workingHours: WORKING_HOURS,
    hasSavedHours: true,
    products: PRODUCTS,
    offers: OFFERS,
    videos: VIDEOS,
    deliveryLinks: DELIVERY_LINKS,
    isOpenNow: true,
  };
}
