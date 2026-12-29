import { CountWords, formatArabicCount } from '../../../shared/formatting/arabic-count';
import { StatDeltaTone } from '../../../shared/ui/stat-card/stat-card';
import { MerchantStatCard } from '../models/merchant-stat-card';
import { MerchantStats } from '../models/merchant-stats';

const LAST_30_DAYS_CAPTION = 'آخر 30 يوماً';
const RATING_DECIMALS = 1;
const PERSON_WORDS: CountWords = {
  one: 'مستخدم واحد',
  two: 'مستخدمان',
  few: 'مستخدمين',
  many: 'مستخدماً',
};
const REVIEW_WORDS: CountWords = {
  one: 'مراجعة واحدة',
  two: 'مراجعتين',
  few: 'مراجعات',
  many: 'مراجعة',
};

/** "%14+" is how the design writes a rise, and "%14-" a fall; no change gets no chip. */
export function formatChangePercent(percent: number): string | null {
  if (percent === 0) {
    return null;
  }
  return percent > 0 ? `%${percent}+` : `%${Math.abs(percent)}-`;
}

function deltaToneOf(percent: number): StatDeltaTone {
  return percent < 0 ? 'fall' : 'rise';
}

/** RTL puts the first card on the right, so this reads the design right to left. */
export function buildMerchantStatCards(stats: MerchantStats): readonly MerchantStatCard[] {
  return [
    {
      icon: 'eye-feather',
      label: 'مشاهدات متجرك',
      value: String(stats.viewCount),
      valueDirection: 'ltr',
      caption: LAST_30_DAYS_CAPTION,
      delta: formatChangePercent(stats.viewChangePercent),
      deltaTone: deltaToneOf(stats.viewChangePercent),
    },
    {
      icon: 'search-feather',
      label: 'مرات الظهور في البحث',
      value: String(stats.searchAppearanceCount),
      valueDirection: 'ltr',
      caption: LAST_30_DAYS_CAPTION,
      delta: formatChangePercent(stats.searchAppearanceChangePercent),
      deltaTone: deltaToneOf(stats.searchAppearanceChangePercent),
    },
    {
      icon: 'heart-feather',
      label: 'المفضلة',
      value: formatArabicCount(stats.favoriteCount, PERSON_WORDS),
      valueDirection: 'rtl',
      caption: 'أضافوا متجرك إلى المفضلة',
      delta: null,
      deltaTone: 'rise',
    },
    {
      icon: 'star-feather',
      label: 'متوسط التقييم',
      value: stats.averageRating.toFixed(RATING_DECIMALS),
      valueDirection: 'ltr',
      caption: `مستند إلى ${formatArabicCount(stats.reviewCount, REVIEW_WORDS)}`,
      delta: null,
      deltaTone: 'rise',
    },
  ];
}
