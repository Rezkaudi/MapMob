/** Which parts of a place differ from the saved place, each saved on its own route. */
export interface PlaceChanges {
  readonly store: boolean;
  readonly week: boolean;
  readonly media: boolean;
  readonly products: boolean;
  readonly deliveryLinks: boolean;
}
