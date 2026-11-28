import { PLAN_TIER, field, optionalField } from '../shared-fields';
import { DELIVERY_LINK_FIELDS, DELIVERY_LINK_WRITE_FIELDS } from './delivery-link-fields';

export const PLACE_STATUS = 'enum: active | suspended | pending';
const DAY_NAMES = 'saturday | sunday | monday | tuesday | wednesday | thursday | friday';
const REF = '{ id, name }';
const SOCIAL_LINK_TYPE = 'enum: page | post | story';

export const PLACE_ROW_FIELDS = [
  field('id', 'string'),
  field('code', 'string', 'Human reference such as PL-0012. Unique, made by the server.'),
  field('name', 'string'),
  field(
    'publicUrl',
    'string (url)',
    'The public page of the place, https://mapmob.app/store/{places.slug}. The QR card and the row QR dialog encode it.',
  ),
  field(
    'logoUrl',
    'string (url) | null',
    'null when there is no logo; the dashboard draws a placeholder.',
  ),
  field('category', 'object', `${REF} of the main category.`),
  field('governorate', 'object', REF),
  field('rating', 'number', 'Average of rated reviews, one decimal. 0 with none.'),
  field('reviewCount', 'integer'),
  field('status', PLACE_STATUS),
  field('planTier', PLAN_TIER, 'Tier of the current subscription.'),
  field('createdAt', 'datetime (ISO 8601)', 'When the place was added.'),
];

export const PLACE_DETAIL_FIELDS = [
  field(
    'id / code / name / publicUrl / status / logoUrl / rating / reviewCount',
    '',
    'As in the list row.',
  ),
  field('description', 'string | null'),
  field('mainCategory', 'object', REF),
  field(
    'englishName / englishDescription / englishAddress',
    'string | null',
    'The English name, description and detailed address the edit form shows. null when none was typed; the app then shows the Arabic text.',
  ),
  field('subCategory', 'object | null', REF),
  field('isOpenNow', 'boolean', 'From the working hours, in Damascus time.'),
  field(
    'owner',
    'object',
    '{ name | null, phone, email }. email is the sign-in from place_owner_accounts; the password is never sent.',
  ),
  field(
    'contact',
    'object',
    'phone, and extraPhone / website, each null when unset.',
  ),
  field(
    'socialLinks',
    'object[]',
    `The "وسائل التواصل" cards, in sortOrder: { platform { key, name, englishName, iconUrl }, type: ${SOCIAL_LINK_TYPE}, url, sortOrder }. A platform can have several links; [] when there are none.`,
  ),
  field('location', 'object', `{ governorate ${REF}, area ${REF}, address, latitude, longitude }`),
  field(
    'workingHours',
    'object[]',
    `Always 7 rows, Saturday first: { day: ${DAY_NAMES}, isOpen, openTime | null, closeTime | null } (HH:mm).`,
  ),
  field(
    'subscription',
    'object | null',
    `{ plan { id, name, tier }, status: active | paused | expired, startsOn, endsOn }. null before the first one.`,
  ),
  field('images', 'object[]', '{ id, url } in display order.'),
  field('videos', 'object[]', '{ id, url, posterUrl, durationSeconds }'),
  field(
    'products',
    'object[]',
    '{ id, name, price, currency: SYP | USD, imageUrl | null, isAvailable, orderUrl | null }',
  ),
  field(
    'offers',
    'object[]',
    "The place's offers: { id, title, description, startsOn, endsOn, status, imageUrl | null }. Same status words as /offers.",
  ),
  ...DELIVERY_LINK_FIELDS,
  field('createdAt / updatedAt', 'datetime (ISO 8601)'),
];

export const PLACE_WRITE_FIELDS = [
  field('name', 'string', 'Max 150.'),
  optionalField('englishName', 'string', 'Max 150. The place name in English.'),
  optionalField('ownerName', 'string', 'Max 100.'),
  field('ownerPhone', 'string', 'Syrian number, 10 digits starting 09, e.g. 0931234567.'),
  field(
    'ownerEmail',
    'string (email)',
    'The place owner sign-in for the owner dashboard (place_owner_accounts.email). Unique: 422 when taken.',
  ),
  field('ownerPassword', 'string', 'Min 8. Store a bcrypt hash only.'),
  field('mainCategoryId', 'string', 'An active main category.'),
  optionalField('subCategoryId', 'string', 'Must be a child of mainCategoryId.'),
  field('governorateId', 'string'),
  field('areaId', 'string', 'Must belong to governorateId.'),
  field('address', 'string', 'Max 255.'),
  optionalField('englishAddress', 'string', 'Max 255. The detailed address in English.'),
  field('latitude', 'number', '-90 to 90. From the map pin.'),
  field('longitude', 'number', '-180 to 180.'),
  field('phone', 'string', 'The public phone.'),
  optionalField('extraPhone', 'string'),
  optionalField('website', 'string (url)', 'Full https URL.'),
  optionalField(
    'socialLinks[n][platform]',
    'string',
    'The key of a social platform from GET /social-platforms, e.g. instagram. The same key may repeat for several links.',
  ),
  optionalField('socialLinks[n][type]', SOCIAL_LINK_TYPE, 'Required with each link.'),
  optionalField('socialLinks[n][url]', 'string (url)', 'Max 255. Full http(s) URL.'),
  optionalField(
    'socialLinks[n][sortOrder]',
    'integer',
    'From 0, in the order the cards show them. The list replaces the saved one; no rows clears it.',
  ),
  optionalField('description', 'string', 'Max 2000.'),
  optionalField('englishDescription', 'string', 'Max 2000. The description in English.'),
  field(
    'planId',
    'string',
    'Sets the current subscription plan. Money is recorded separately with POST /payments.',
  ),
  field('status', PLACE_STATUS, 'A new place is usually pending.'),
  field('workingHours[n][day]', `enum: ${DAY_NAMES}`, 'Exactly 7 rows, each day once.'),
  field('workingHours[n][isOpen]', 'boolean'),
  optionalField(
    'workingHours[n][openTime] / [closeTime]',
    'string (HH:mm)',
    'Required when isOpen is true; closeTime after openTime.',
  ),
  ...DELIVERY_LINK_WRITE_FIELDS,
  optionalField('logo', 'file (png, jpg, webp; max 2 MB)'),
  optionalField(
    'images[]',
    'file[] (png, jpg, webp; max 5 MB each)',
    'Plan limit on the total: free 3, basic 30, featured 100.',
  ),
  optionalField(
    'videos[]',
    'file[] (mp4; max 50 MB each)',
    'Plan limit on the total: free 1, basic 5, featured 20.',
  ),
  optionalField(
    'products[n][name]',
    'string',
    'Plan limit: free 3, basic 10, featured 50 products.',
  ),
  optionalField('products[n][englishName]', 'string', 'The product name in English.'),
  optionalField('products[n][price]', 'number', '0 or more.'),
  optionalField('products[n][currency]', 'enum: SYP | USD'),
  optionalField('products[n][isAvailable]', 'boolean', 'Default true.'),
  optionalField('products[n][orderUrl]', 'string (url)', 'Link to an outside ordering app.'),
  optionalField('products[n][image]', 'file (png, jpg, webp; max 2 MB)'),
];

const SIGN_IN_FIELDS_SET_ON_CREATE = ['ownerEmail', 'ownerPhone'];

/** The owner signs in with the email or phone, set once on create; an update may leave the password out. */
export const PLACE_UPDATE_FIELDS = PLACE_WRITE_FIELDS.filter(
  (one) => !SIGN_IN_FIELDS_SET_ON_CREATE.includes(one.name),
).map((one) =>
  one.name === 'ownerPassword'
    ? optionalField('ownerPassword', 'string', 'Min 8. Leave it out to keep the saved password.')
    : one,
);
