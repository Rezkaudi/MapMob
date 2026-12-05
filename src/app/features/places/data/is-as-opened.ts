import { EditedPlaceProduct } from '../models/edited-place-product';
import { PlaceProduct } from '../models/place-product';

/** The product is just as the form opened it: no new picture and no field changed. */
export function isAsOpened(
  product: EditedPlaceProduct,
  openedProducts: readonly PlaceProduct[],
): boolean {
  const { imageFile, ...fields } = product;
  const opened = openedProducts.find((candidate) => candidate.id === product.id);
  return !imageFile && opened !== undefined && JSON.stringify(fields) === JSON.stringify(opened);
}
