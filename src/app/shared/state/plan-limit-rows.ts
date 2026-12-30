import { PlanLimits } from '../models/plan-limits';

/** Arabic switches the counted noun again above ten. */
export const LAST_PLURAL_COUNT = 10;
export const UNLIMITED_LABEL = 'غير محدود ⚡';
const UNAVAILABLE_LABEL = 'غير متاح';

/** One "label: value" line inside the card's grey limits box. */
export interface PlanLimitRow {
  readonly label: string;
  readonly value: string;
}

function formatAds(count: number): string {
  if (count === 1) {
    return 'إعلان واحد شهرياً';
  }
  if (count === 2) {
    return 'إعلانان شهرياً';
  }
  return `${count} ${count <= LAST_PLURAL_COUNT ? 'إعلانات' : 'إعلاناً'} شهرياً`;
}

function formatOffers(count: number): string {
  if (count === 1) {
    return 'عرض نشط واحد';
  }
  if (count === 2) {
    return 'عرضان نشطان';
  }
  return count <= LAST_PLURAL_COUNT ? `${count} عروض نشطة` : `${count} عرضاً نشطاً`;
}

function formatImages(count: number): string {
  if (count === 1) {
    return 'صورة واحدة';
  }
  return count <= LAST_PLURAL_COUNT ? `حتى ${count} صور` : `${count} صورة`;
}

function formatVideos(count: number): string {
  if (count === 1) {
    return 'فيديو واحد';
  }
  if (count === 2) {
    return 'فيديوهان';
  }
  return count <= LAST_PLURAL_COUNT ? `حتى ${count} فيديوهات` : `${count} فيديو`;
}

function format(limit: number | null, words: (count: number) => string): string {
  if (limit === null) {
    return UNLIMITED_LABEL;
  }
  return limit === 0 ? UNAVAILABLE_LABEL : words(limit);
}

export function buildPlanLimitRows(limits: PlanLimits): readonly PlanLimitRow[] {
  return [
    { label: 'عدد الإعلانات:', value: format(limits.adsPerMonth, formatAds) },
    { label: 'عدد العروض:', value: format(limits.activeOffers, formatOffers) },
    { label: 'معرض الصور:', value: format(limits.galleryImages, formatImages) },
    { label: 'الفيديوهات:', value: format(limits.videos, formatVideos) },
  ];
}
