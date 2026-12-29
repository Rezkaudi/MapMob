import { CountWords, formatArabicCount } from '../../../shared/formatting/arabic-count';
import { describePlanQuota } from '../../../shared/state/plan-quota';
import { MediaKind } from '../models/media-kind';
import { MediaUsage } from '../models/media-usage';
import { MerchantMediaLibrary } from '../models/merchant-media-library';
import {
  IMAGE_QUOTA_NOUNS,
  MEDIA_QUOTA_NOUNS,
  MEDIA_WORDS,
  UNCAPPED_MEDIA_NOTICE,
  VIDEO_QUOTA_NOUNS,
} from './media-quota-nouns';

function countKind({ items }: MerchantMediaLibrary, kind: MediaKind): number {
  return items.filter((item) => item.kind === kind).length;
}

/** The plan caps pictures and videos apart, so each has its own card unless one cap covers both. */
export function describeMediaUsage(library: MerchantMediaLibrary): readonly MediaUsage[] {
  const { totalLimit, imageLimit, videoLimit, items } = library;
  if (totalLimit !== null) {
    return [
      {
        title: 'الوسائط المستخدمة',
        quota: describePlanQuota(items.length, totalLimit, MEDIA_QUOTA_NOUNS),
      },
    ];
  }
  return [
    {
      title: 'الصور المستخدمة',
      quota: describePlanQuota(countKind(library, 'image'), imageLimit, IMAGE_QUOTA_NOUNS),
    },
    {
      title: 'الفيديوهات المستخدمة',
      quota: describePlanQuota(countKind(library, 'video'), videoLimit, VIDEO_QUOTA_NOUNS),
    },
  ];
}

/** "الحد المسموح 5 وسائط", under the count tiles of a plan with one shared cap. */
export function describeMediaLimit(totalLimit: number): string {
  return `الحد المسموح ${formatArabicCount(totalLimit, MEDIA_WORDS)}`;
}

function writeLeft(used: number, limit: number | null, words: CountWords): string {
  return limit === null
    ? `${words.few} بلا حد`
    : formatArabicCount(Math.max(0, limit - used), words);
}

/** The grey line at the top of the add dialog. */
export function describeMediaDialogNotice(library: MerchantMediaLibrary): string {
  const { totalLimit, imageLimit, videoLimit, items, plan } = library;
  if (totalLimit !== null) {
    const left = writeLeft(items.length, totalLimit, MEDIA_WORDS);
    return `متبقي لديك ${left} ضمن ${plan.name} (${describeMediaLimit(totalLimit)})`;
  }
  if (imageLimit === null && videoLimit === null) {
    return UNCAPPED_MEDIA_NOTICE;
  }
  const images = writeLeft(
    countKind(library, 'image'),
    imageLimit,
    IMAGE_QUOTA_NOUNS.remainingWords,
  );
  const videos = writeLeft(
    countKind(library, 'video'),
    videoLimit,
    VIDEO_QUOTA_NOUNS.remainingWords,
  );
  return `متبقي لديك ${images} و${videos} ضمن ${plan.name}`;
}
