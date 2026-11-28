import { SocialPlatform } from './social-platform';

/** "إنستغرام (Instagram)", or the Arabic name alone when there is no English one. */
export function toSocialPlatformLabel(platform: SocialPlatform): string {
  return platform.englishName ? `${platform.name} (${platform.englishName})` : platform.name;
}
