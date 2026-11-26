/** The store of an offer, as the live server sends it. */
export interface LiveOfferPlace {
  readonly id: number | string;
  readonly name: string;
  readonly categoryName: string | null;
  readonly address: string | null;
}
