import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';

export function buildSocialPlatform(overrides: Partial<SocialPlatform> = {}): SocialPlatform {
  return {
    key: 'instagram',
    name: 'إنستغرام',
    englishName: 'Instagram',
    iconUrl: 'assets/social-icons/instagram.svg',
    ...overrides,
  };
}

export function buildSocialPlatformDraft(
  overrides: Partial<SocialPlatformDraft> = {},
): SocialPlatformDraft {
  return {
    name: 'تيك توك',
    englishName: 'TikTok',
    iconFile: new File(['icon'], 'tiktok.png', { type: 'image/png' }),
    accountUrl: 'https://tiktok.com/@mapmobapp',
    ...overrides,
  };
}
