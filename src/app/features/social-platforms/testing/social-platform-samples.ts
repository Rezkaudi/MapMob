import { SocialPlatform } from '../models/social-platform';

const ICON_FOLDER = 'assets/social-icons';

function buildSamplePlatform(key: string, name: string, englishName: string): SocialPlatform {
  return { key, name, englishName, iconUrl: `${ICON_FOLDER}/${key}.svg` };
}

/** The platforms the add-place design draws, plus Telegram from the contact page. */
export const SOCIAL_PLATFORM_SAMPLES: readonly SocialPlatform[] = [
  buildSamplePlatform('instagram', 'إنستغرام', 'Instagram'),
  buildSamplePlatform('facebook', 'فيسبوك', 'Facebook'),
  buildSamplePlatform('whatsapp', 'واتساب', 'WhatsApp'),
  buildSamplePlatform('telegram', 'تلغرام', 'Telegram'),
];
