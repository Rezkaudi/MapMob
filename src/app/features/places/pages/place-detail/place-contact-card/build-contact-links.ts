import { PlaceContact } from '../../../models/place-contact';
import { PlaceSocialAccount } from '../../../models/place-social-account';
import { ContactLink } from './contact-link';

const PHONE_ICON = 'phone-feather';
const WHATSAPP_ICON = 'whatsapp-fill';
const WEBSITE_ICON = 'globe';
const OTHER_PLATFORM_ICON = 'link-chain';
const WHATSAPP_KEY = 'whatsapp';
const WHATSAPP_LINK_PREFIX = 'https://wa.me/';

const PLATFORM_ICONS: Readonly<Record<string, string>> = {
  whatsapp: WHATSAPP_ICON,
  facebook: 'facebook-feather',
  instagram: 'instagram-fill',
  telegram: 'telegram-outline',
};

function toWhatsAppHref(value: string): string {
  return value.startsWith('http') ? value : `${WHATSAPP_LINK_PREFIX}${value.replace(/\D/g, '')}`;
}

function toContactRows(contact: PlaceContact): ContactLink[] {
  return [
    { icon: PHONE_ICON, label: contact.phone, href: `tel:${contact.phone}` },
    { icon: PHONE_ICON, label: contact.extraPhone, href: `tel:${contact.extraPhone}` },
    { icon: WHATSAPP_ICON, label: contact.whatsapp, href: toWhatsAppHref(contact.whatsapp) },
    { icon: WEBSITE_ICON, label: contact.website, href: contact.website },
  ].filter((row) => row.label.trim());
}

/** The contact fields first, then every social link; WhatsApp is shown once. */
export function buildContactLinks(
  contact: PlaceContact,
  socialAccounts: readonly PlaceSocialAccount[],
): readonly ContactLink[] {
  const hasWhatsAppField = Boolean(contact.whatsapp.trim());
  const socialRows = socialAccounts
    .filter((account) => !(hasWhatsAppField && account.platformKey === WHATSAPP_KEY))
    .flatMap((account) =>
      account.links.map((link) => ({
        icon: PLATFORM_ICONS[account.platformKey] ?? OTHER_PLATFORM_ICON,
        label: link.url,
        href: link.url,
      })),
    );
  return [...toContactRows(contact), ...socialRows];
}
