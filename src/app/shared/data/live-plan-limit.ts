// The server refuses an empty limit, so "unlimited" travels as this number.
export const LIVE_UNLIMITED_LIMIT = 9999;

/** A plan cap as the panel holds it: `null` means no cap. */
export function toPlanLimit(liveLimit: number | null | undefined): number | null {
  return liveLimit === null || liveLimit === undefined || liveLimit >= LIVE_UNLIMITED_LIMIT
    ? null
    : liveLimit;
}
