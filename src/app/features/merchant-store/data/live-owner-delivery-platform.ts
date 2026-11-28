/** A row of GET /owner/delivery-platforms: every ordering app the admins set up. */
export interface LiveOwnerDeliveryPlatform {
  readonly id: string;
  readonly name: string;
  readonly logo: string | null;
  readonly isActive: boolean;
}
