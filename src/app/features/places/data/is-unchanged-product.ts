import { englishTextOf } from '../../../shared/data/english-text-of';
import { EditedPlaceProduct } from '../models/edited-place-product';
import { LiveProductRow } from './live-product-row';

export const LIVE_ACTIVE_PRODUCT_STATUS = 'active';

/** Nothing the admin can change differs from the saved row, so the product needs no save. */
export function isUnchangedProduct(product: EditedPlaceProduct, row: LiveProductRow): boolean {
  return (
    !product.imageFile &&
    product.englishName.trim() === englishTextOf(row.translations?.['name']) &&
    product.name === row.name &&
    product.price === Number(row.price) &&
    product.currency === row.currency_code &&
    product.isAvailable === (row.status === LIVE_ACTIVE_PRODUCT_STATUS) &&
    product.orderUrl === (row.orderUrl ?? '')
  );
}
