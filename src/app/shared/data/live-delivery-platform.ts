/** An ordering app as the live server sends it. `name` always comes back in English. */
export interface LiveDeliveryPlatform {
  readonly id: number | string;
  readonly name: string;
  readonly logo: string | null;
  readonly is_active: boolean;
  readonly sort_order: number | null;
  /** Not kept by the server yet; the panel sends it so it is saved once the backend adds it. */
  readonly website_url?: string | null;
  readonly created_at: string;
  /** Places that link to this platform. Sent on the platform list and detail only. */
  readonly storeCount?: number;
  /** App users sent to this platform. Sent on the platform list and detail only. */
  readonly clickCount?: number;
  /** The delivery company place, once the server links platforms to places. */
  readonly store_id?: number | string | null;
  readonly store?: {
    readonly id: number | string;
    readonly name: string;
    readonly logo: string | null;
  } | null;
}
