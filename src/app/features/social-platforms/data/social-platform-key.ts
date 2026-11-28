const NOT_A_KEY_LETTER = /[^a-z0-9]+/g;
const FALLBACK_KEY_PREFIX = 'platform-';

/** `TikTok` → `tiktok`; a name with no Latin letters falls back to a numbered key. */
export function toSocialPlatformKey(englishName: string, position: number): string {
  const key = englishName.toLowerCase().replace(NOT_A_KEY_LETTER, '');
  return key || `${FALLBACK_KEY_PREFIX}${position}`;
}
