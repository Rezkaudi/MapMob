import {
  DEFAULT_SOCIAL_LINK_TYPE,
  SOCIAL_LINK_TYPES,
  SocialLinkType,
} from '../../social-platforms/models/social-link-type';
import { PlaceSocialAccount } from '../models/place-social-account';
import { PlaceSocialLink } from '../models/place-social-link';
import { LivePlaceSocialLink } from './live-place-social-link';

type LegacyContact = Readonly<
  Record<'whatsapp' | 'facebook' | 'instagram' | 'telegram', string | null | undefined>
>;

const WHATSAPP_LINK_PREFIX = 'https://wa.me/';
const LEGACY_PLATFORMS = ['whatsapp', 'facebook', 'instagram', 'telegram'] as const;

function toLinkType(type: string | null | undefined): SocialLinkType {
  return SOCIAL_LINK_TYPES.find((known) => known === type) ?? DEFAULT_SOCIAL_LINK_TYPE;
}

function groupByPlatform(links: readonly LivePlaceSocialLink[]): readonly PlaceSocialAccount[] {
  const byPlatform = new Map<string, PlaceSocialLink[]>();
  [...links]
    .sort((first, second) => (first.sortOrder ?? 0) - (second.sortOrder ?? 0))
    .forEach((link) => {
      const platformLinks = byPlatform.get(link.platform) ?? [];
      platformLinks.push({ type: toLinkType(link.type), url: link.url });
      byPlatform.set(link.platform, platformLinks);
    });
  return [...byPlatform].map(([platformKey, platformLinks]) => ({
    platformKey,
    links: platformLinks,
  }));
}

/** A server that keeps no link list still has the four single contact fields. */
function fromLegacyContact(contact: LegacyContact): readonly PlaceSocialAccount[] {
  return LEGACY_PLATFORMS.filter((platform) => contact[platform]).map((platform) => {
    const value = contact[platform] ?? '';
    const url = platform === 'whatsapp' ? `${WHATSAPP_LINK_PREFIX}${value}` : value;
    return { platformKey: platform, links: [{ type: DEFAULT_SOCIAL_LINK_TYPE, url }] };
  });
}

export function toPlaceSocialAccounts(
  links: readonly LivePlaceSocialLink[] | undefined,
  contact: LegacyContact,
): readonly PlaceSocialAccount[] {
  return links && links.length > 0 ? groupByPlatform(links) : fromLegacyContact(contact);
}
