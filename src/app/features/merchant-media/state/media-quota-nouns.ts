import { CountWords } from '../../../shared/formatting/arabic-count';
import { QuotaNouns } from '../../../shared/models/quota-nouns';

export const UNCAPPED_MEDIA_NOTICE = 'باقتك الحالية لا تحدّ عدد الصور والفيديوهات.';

export const MEDIA_WORDS: CountWords = {
  one: 'وسيط واحد',
  two: 'وسيطان',
  few: 'وسائط',
  many: 'وسيطاً',
};

export const IMAGE_QUOTA_NOUNS: QuotaNouns = {
  limitWords: { one: 'صورة واحدة', two: 'صورتين', few: 'صور', many: 'صورة' },
  remainingWords: { one: 'صورة واحدة', two: 'صورتان', few: 'صور', many: 'صورة' },
  uncappedNotice: 'باقتك الحالية لا تحدّ عدد الصور.',
};

export const VIDEO_QUOTA_NOUNS: QuotaNouns = {
  limitWords: { one: 'فيديو واحد', two: 'فيديوهين', few: 'فيديوهات', many: 'فيديو' },
  remainingWords: { one: 'فيديو واحد', two: 'فيديوهان', few: 'فيديوهات', many: 'فيديو' },
  uncappedNotice: 'باقتك الحالية لا تحدّ عدد الفيديوهات.',
};

/** For the plans that cap pictures and videos together. */
export const MEDIA_QUOTA_NOUNS: QuotaNouns = {
  limitWords: {
    one: 'وسيط مستخدم',
    two: 'وسيطين مستخدمين',
    few: 'وسائط مستخدمة',
    many: 'وسيطاً مستخدماً',
  },
  remainingWords: MEDIA_WORDS,
  uncappedNotice: UNCAPPED_MEDIA_NOTICE,
};
