import { DeliveryLink } from '../../../shared/models/delivery-link';
import { LiveOwnerDeliveryPlatform } from './live-owner-delivery-platform';

/** The place's own links first, then an empty one for every other active platform, so the owner can add it. */
export function withEveryDeliveryPlatform(
  links: readonly DeliveryLink[],
  platforms: readonly LiveOwnerDeliveryPlatform[],
): DeliveryLink[] {
  const linkedIds = new Set(links.map((link) => link.platform.id));
  const unlinked = platforms
    .filter((platform) => platform.isActive && !linkedIds.has(String(platform.id)))
    .map(toEmptyLink);
  return [...links, ...unlinked];
}

function toEmptyLink(platform: LiveOwnerDeliveryPlatform): DeliveryLink {
  return {
    platform: {
      id: String(platform.id),
      name: platform.name,
      latinName: platform.name,
      logoUrl: platform.logo,
    },
    isEnabled: false,
    storeUrl: null,
  };
}
