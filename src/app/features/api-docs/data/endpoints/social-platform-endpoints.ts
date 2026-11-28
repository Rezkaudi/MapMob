import { ApiFeature } from '../../models/api-feature';
import {
  SOCIAL_PLATFORM_FORM,
  SOCIAL_PLATFORM_LIST,
  SOCIAL_PLATFORM_ROW,
} from '../examples/social-platform-examples';
import { field, optionalField } from '../shared-fields';

const PLATFORM_FIELDS = [
  field(
    'key',
    'string',
    'Unique. Lower-case Latin letters and digits, made by the server from the English name (tiktok). The value of socialLinks[n][platform].',
  ),
  field('name', 'string', 'Arabic name, e.g. إنستغرام.'),
  field('englishName', 'string | null', 'e.g. Instagram. The card shows "name (englishName)".'),
  field('iconUrl', 'string (url)', 'The round icon of the cards.'),
];

const DUPLICATE_KEY = {
  status: 409,
  when: 'Another platform already has the key this English name makes.',
  example: { message: 'A social platform with this name already exists.' },
};

export const SOCIAL_PLATFORMS_FEATURE: ApiFeature = {
  id: 'social-platforms',
  name: 'Social platforms',
  app: 'admin',
  screen: '/admin/places/new',
  permissionModule: 'places',
  intro:
    'One shared list of social apps (social_platforms), such as Instagram or TikTok. The "وسائل التواصل" section of the place form and the MapMob accounts of the "تواصل معنا" page pick from it, and their "إضافة وسيلة تواصل جديدة" dialog adds to it. Places keep their links in place_social_links; the contact page keeps socialLinks in its page fields.',
  endpoints: [
    {
      id: 'social-platforms-list',
      method: 'GET',
      path: '/social-platforms',
      summary: 'Every platform, for the picker of the place form.',
      response: {
        status: 200,
        description: 'Not paged: the list is short.',
        example: SOCIAL_PLATFORM_LIST,
        fields: PLATFORM_FIELDS.map((one) => ({ ...one, name: `data[].${one.name}` })),
      },
      notes: ['Order by created_at, so the first platforms stay first.'],
    },
    {
      id: 'social-platforms-create',
      method: 'POST',
      path: '/social-platforms',
      summary: 'Add a platform from the "إضافة وسيلة تواصل جديدة" dialog.',
      body: {
        contentType: 'multipart/form-data',
        fields: [
          field('name[ar]', 'string', 'Max 60. Arabic name.'),
          optionalField('name[en]', 'string', 'Max 60. English name; it makes the key.'),
          field('icon', 'file', 'PNG, JPG, SVG or WEBP, max 2 MB. Shown at 128×128.'),
        ],
        example: SOCIAL_PLATFORM_FORM,
      },
      response: {
        status: 201,
        description: 'The new platform.',
        example: { data: SOCIAL_PLATFORM_ROW },
      },
      errors: [DUPLICATE_KEY],
      notes: [
        'The dialog also asks for "رابط الحساب الرسمي". That link is not sent here: the form adds it as the first link of the place, saved with the place.',
      ],
    },
  ],
};
