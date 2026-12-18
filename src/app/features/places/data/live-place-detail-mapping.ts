import { toPlaceSocialAccounts } from './live-place-social-accounts';
import { formatClockDuration } from '../../../shared/formatting/clock-duration';
import { englishTextOf } from '../../../shared/data/english-text-of';
import { LivePlan } from '../../../shared/data/live-plan';
import { DeliveryLink } from '../../../shared/models/delivery-link';
import { CurrencyCode } from '../../../shared/money/currency-code';
import { formatArabicRelativeTime } from '../../../shared/formatting/arabic-relative-time';
import { formatLatinDigitDate } from '../../../shared/formatting/latin-digit-date';
import { PlaceDetail } from '../models/place-detail';
import { PlaceOffer } from '../models/place-offer';
import { PlaceProduct } from '../models/place-product';
import { PlaceSubscription } from '../models/place-subscription';
import { LivePlaceDetail, LivePlaceOffer, LivePlaceProduct } from './live-place-detail';
import { toPlaceStatus } from './live-place-mapping';
import { toPlacePlan } from './live-place-plan';
import { FREE_PLACE_PLAN } from '../models/place-plan';
import { toWorkingHoursRows } from './live-working-hours';

const ACTIVE_OFFER = 'active';

export function toPlaceDetail(
  live: LivePlaceDetail,
  now: Date,
  plans: readonly LivePlan[],
  deliveryLinks: readonly DeliveryLink[],
): PlaceDetail {
  const status = toPlaceStatus(live.status);
  const translations = live.translations ?? {};
  return {
    id: live.id,
    code: live.code,
    name: live.name,
    englishName: englishTextOf(translations['name']),
    publicUrl: live.publicUrl ?? '',
    status,
    description: live.description ?? '',
    englishDescription: englishTextOf(translations['description']),
    mainCategory: live.mainCategory?.name ?? '',
    subCategory: live.subCategory?.name ?? '',
    images: live.images.map((image) => image.url),
    owner: {
      name: live.owner?.name ?? '',
      phone: live.owner?.phone ?? '',
      email: live.owner?.email ?? '',
    },
    subscription: toSubscription(live, status, plans),
    activity: {
      addedAt: live.createdAt,
      updatedLabel: formatArabicRelativeTime(live.updatedAt, now),
    },
    contact: {
      phone: live.contact?.phone ?? '',
      extraPhone: live.contact?.extraPhone ?? '',
      website: live.contact?.website ?? '',
      whatsapp: live.contact?.whatsapp ?? '',
      facebook: live.contact?.facebook ?? '',
      instagram: live.contact?.instagram ?? '',
      telegram: live.contact?.telegram ?? '',
    },
    socialAccounts: toPlaceSocialAccounts(live.socialLinks, {
      whatsapp: live.contact?.whatsapp,
      facebook: live.contact?.facebook,
      instagram: live.contact?.instagram,
      telegram: live.contact?.telegram,
    }),
    location: {
      city: live.location?.governorate?.name ?? '',
      region: live.location?.area?.name ?? '',
      address: live.location?.address ?? '',
      englishAddress: englishTextOf(translations['address']),
      latitude: live.location?.latitude ?? 0,
      longitude: live.location?.longitude ?? 0,
    },
    workingHours: toWorkingHoursRows(live.workingHours, now),
    hasSavedHours: live.workingHours.length > 0,
    products: live.products.map(toProduct),
    offers: live.offers.map(toOffer),
    videos: live.videos.map((video) => ({
      id: video.id,
      url: video.url,
      posterUrl: video.posterUrl ?? '',
      duration: video.duration || formatClockDuration(video.durationSeconds),
    })),
    deliveryLinks,
    isOpenNow: live.isOpenNow,
  };
}

function toSubscription(
  live: LivePlaceDetail,
  placeStatus: PlaceSubscription['status'],
  plans: readonly LivePlan[],
) {
  if (!live.subscription) {
    return { plan: FREE_PLACE_PLAN, status: placeStatus, renewsAt: '' } satisfies PlaceSubscription;
  }
  return {
    plan: toPlacePlan(live.subscription.plan.tier, plans, live.subscription.plan.name),
    status: toPlaceStatus(live.subscription.status),
    renewsAt: live.subscription.endsOn ?? '',
  } satisfies PlaceSubscription;
}

function toProduct(product: LivePlaceProduct): PlaceProduct {
  return {
    id: product.id,
    name: product.name,
    englishName: englishTextOf(product.translations?.['name']),
    price: product.price,
    currency: product.currency as CurrencyCode,
    imageUrl: product.imageUrl ?? '',
    isAvailable: product.isAvailable,
    orderUrl: product.orderUrl ?? '',
  };
}

function toOffer(offer: LivePlaceOffer): PlaceOffer {
  return {
    id: offer.id,
    title: offer.title,
    description: offer.description ?? '',
    dateRange: `${formatLatinDigitDate(offer.startsOn)} - ${formatLatinDigitDate(offer.endsOn)}`,
    imageUrl: offer.imageUrl ?? '',
    isActive: offer.status === ACTIVE_OFFER,
  };
}
