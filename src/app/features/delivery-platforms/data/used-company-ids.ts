import { LiveDeliveryPlatform } from '../../../shared/data/live-delivery-platform';

/** A company that is already a platform is not offered again. */
export function usedCompanyIds(platforms: readonly LiveDeliveryPlatform[]): ReadonlySet<string> {
  const ids = platforms.map((platform) => platform.store_id ?? platform.store?.id ?? null);
  return new Set(ids.filter((id) => id !== null).map(String));
}
