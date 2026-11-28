import { SocialPlatform } from '../../../social-platforms/models/social-platform';

/** The four first accounts keep the full-colour logos the design draws. */
const BRAND_LOGOS: Readonly<Record<string, string>> = {
  facebook: 'assets/icons/brand-facebook.svg',
  instagram: 'assets/icons/brand-instagram.svg',
  telegram: 'assets/icons/brand-telegram.svg',
  whatsapp: 'assets/icons/brand-whatsapp.svg',
};

/** The design labels each row with the platform's English name, "Facebook". */
export function toContactSocialLabel(platformKey: string, platform: SocialPlatform | undefined): string {
  return platform?.englishName || platform?.name || platformKey;
}

export function toContactSocialIcon(platformKey: string, platform: SocialPlatform | undefined): string {
  return BRAND_LOGOS[platformKey] ?? platform?.iconUrl ?? '';
}
