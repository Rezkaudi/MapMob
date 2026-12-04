/** The company page a new platform copies its names, website and logo from. */
export interface DeliveryCompanyDetail {
  readonly id: string;
  readonly name: string;
  readonly englishName: string;
  readonly logoUrl: string | null;
  readonly websiteUrl: string | null;
}
