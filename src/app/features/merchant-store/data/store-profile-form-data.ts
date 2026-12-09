import { setTranslatedField } from '../../../shared/data/set-translated-field';
import { StoreProfileUpdate } from '../models/store-profile-update';
import { StoreWorkingDay } from '../models/store-working-day';
import { ALL_DAY_CLOSE_TIME, ALL_DAY_OPEN_TIME } from './all-day-hours';
import { liveDayNumberOf } from './live-week-day';
import { SOCIAL_PLATFORMS } from './social-platforms';

const OPTIONAL_CONTACT_FIELDS = ['email', 'whatsapp'] as const;
const YES = '1';
// The store page edits one link per platform: the store's own page there.
const SOCIAL_LINK_TYPE = 'page';
const NO = '0';
const WHATSAPP_PLATFORM = 'whatsapp';
const WHATSAPP_LINK_PREFIX = 'https://wa.me/';
const LINK_START = 'http';

/** POST with `_method=PUT`, as PHP reads no multipart body on a real PUT. Empty fields, English included, are left out. */
export function toStoreProfileFormData(update: StoreProfileUpdate): FormData {
  const data = new FormData();
  data.set('_method', 'PUT');
  setTranslatedField(data, 'name', update.name, update.englishName);
  if (update.description !== null) {
    setTranslatedField(data, 'description', update.description, update.englishDescription ?? '');
  }
  setTranslatedField(data, 'address', update.address, update.englishAddress);
  data.set('phone', update.phone);
  for (const field of OPTIONAL_CONTACT_FIELDS) {
    const value = update[field];
    if (value !== null) {
      data.set(field, value);
    }
  }
  data.set('latitude', String(update.latitude));
  data.set('longitude', String(update.longitude));
  appendSocialLinks(data, update);
  appendWorkingHours(data, update);
  appendDeliveryLinks(data, update);
  if (update.cover) {
    data.set('coverImage', update.cover);
  }
  return data;
}

function appendSocialLinks(data: FormData, update: StoreProfileUpdate): void {
  toSocialLinks(update).forEach((link, index) => {
    data.set(`socialLinks[${index}][platform]`, link.platform);
    data.set(`socialLinks[${index}][url]`, link.url);
    data.set(`socialLinks[${index}][type]`, SOCIAL_LINK_TYPE);
  });
}

/** WhatsApp goes in the list too: the admin place form reads only the list. */
function toSocialLinks(update: StoreProfileUpdate): readonly { platform: string; url: string }[] {
  const pages = SOCIAL_PLATFORMS.filter((platform) => update[platform] !== null).map(
    (platform) => ({ platform, url: update[platform] ?? '' }),
  );
  if (!update.whatsapp) {
    return pages;
  }
  return [...pages, { platform: WHATSAPP_PLATFORM, url: toWhatsappUrl(update.whatsapp) }];
}

function toWhatsappUrl(whatsapp: string): string {
  return whatsapp.startsWith(LINK_START)
    ? whatsapp
    : `${WHATSAPP_LINK_PREFIX}${whatsapp.replace(/\D/g, '')}`;
}

function appendWorkingHours(data: FormData, update: StoreProfileUpdate): void {
  update.workingHours.forEach((workingDay, index) => {
    const day = update.isOpen24Hours ? openAllDay(workingDay) : workingDay;
    const prefix = `workingHours[${index}]`;
    data.set(`${prefix}[day]`, String(liveDayNumberOf(day.day)));
    data.set(`${prefix}[isOpen]`, day.isOpen ? YES : NO);
    if (day.isOpen && day.openTime !== null && day.closeTime !== null) {
      data.set(`${prefix}[openTime]`, day.openTime);
      data.set(`${prefix}[closeTime]`, day.closeTime);
    }
  });
}

function openAllDay(day: StoreWorkingDay): StoreWorkingDay {
  return { ...day, isOpen: true, openTime: ALL_DAY_OPEN_TIME, closeTime: ALL_DAY_CLOSE_TIME };
}

// The server refuses a link with no address, so a platform that was never set up is left out.
function appendDeliveryLinks(data: FormData, update: StoreProfileUpdate): void {
  update.deliveryLinks
    .filter((link) => link.storeUrl !== null)
    .forEach((link, index) => {
      const prefix = `deliveryLinks[${index}]`;
      data.set(`${prefix}[platformId]`, link.platformId);
      data.set(`${prefix}[isEnabled]`, link.isEnabled ? YES : NO);
      data.set(`${prefix}[url]`, link.storeUrl ?? '');
    });
}
