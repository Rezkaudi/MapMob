import { ContactSocialAccount } from '../models/contact-social-account';
import { LiveContactPage } from './live-contact-page';
import { LiveContactSocialLink } from './live-contact-social-link';

/** The single links the server still keeps, in the order the page draws them. */
export const LEGACY_CONTACT_LINKS = [
  { platformKey: 'facebook', field: 'facebookUrl' },
  { platformKey: 'instagram', field: 'instagramUrl' },
  { platformKey: 'telegram', field: 'telegramUrl' },
  { platformKey: 'whatsapp', field: 'whatsappUrl' },
] as const;

export function toContactSocialAccounts(live: LiveContactPage): readonly ContactSocialAccount[] {
  if (live.socialLinks && live.socialLinks.length > 0) {
    return [...live.socialLinks]
      .sort((first, second) => (first.sortOrder ?? 0) - (second.sortOrder ?? 0))
      .map((link) => ({ platformKey: link.platform, url: link.url }));
  }
  return LEGACY_CONTACT_LINKS.filter(({ field }) => live[field]).map(({ platformKey, field }) => ({
    platformKey,
    url: live[field] ?? '',
  }));
}

export function toLiveContactSocialLinks(
  accounts: readonly ContactSocialAccount[],
): readonly LiveContactSocialLink[] {
  return accounts.map((account, sortOrder) => ({
    platform: account.platformKey,
    url: account.url,
    sortOrder,
  }));
}

/**
 * Fills the single links from the list for servers that read only those. A removed account is
 * left out rather than sent empty, because those links are required there.
 */
export function toLegacyContactLinks(
  accounts: readonly ContactSocialAccount[],
): Partial<Record<(typeof LEGACY_CONTACT_LINKS)[number]['field'], string>> {
  const links: Partial<Record<(typeof LEGACY_CONTACT_LINKS)[number]['field'], string>> = {};
  for (const { platformKey, field } of LEGACY_CONTACT_LINKS) {
    const account = accounts.find((candidate) => candidate.platformKey === platformKey);
    if (account) {
      links[field] = account.url;
    }
  }
  return links;
}
