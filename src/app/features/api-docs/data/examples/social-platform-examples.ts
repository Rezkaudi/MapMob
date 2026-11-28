const STORAGE = 'https://api.mapmob.app/storage';

export const SOCIAL_PLATFORM_ROW = {
  key: 'tiktok',
  name: 'تيك توك',
  englishName: 'TikTok',
  iconUrl: `${STORAGE}/social-platforms/tiktok.png`,
};

export const SOCIAL_PLATFORM_LIST = {
  data: [
    {
      key: 'instagram',
      name: 'إنستغرام',
      englishName: 'Instagram',
      iconUrl: `${STORAGE}/social-platforms/instagram.png`,
    },
    SOCIAL_PLATFORM_ROW,
  ],
};

export const SOCIAL_PLATFORM_FORM = {
  'name[ar]': 'تيك توك',
  'name[en]': 'TikTok',
  icon: '(binary tiktok.png)',
};
