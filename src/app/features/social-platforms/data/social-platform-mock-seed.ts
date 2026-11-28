import { SocialPlatform } from '../models/social-platform';

const ICON_FOLDER = 'assets/social-icons';

function seedPlatform(key: string, name: string, englishName: string): SocialPlatform {
  return { key, name, englishName, iconUrl: `${ICON_FOLDER}/${key}.svg` };
}

/** The platforms the add-place design draws, plus Telegram from the contact page. */
export const SOCIAL_PLATFORM_SEED: readonly SocialPlatform[] = [
  seedPlatform('instagram', 'إنستغرام', 'Instagram'),
  seedPlatform('facebook', 'فيسبوك', 'Facebook'),
  seedPlatform('whatsapp', 'واتساب', 'WhatsApp'),
  seedPlatform('telegram', 'تلغرام', 'Telegram'),
];
