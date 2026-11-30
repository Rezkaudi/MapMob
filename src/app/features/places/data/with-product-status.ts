import { PlaceDetail } from '../models/place-detail';
import { LIVE_ACTIVE_PRODUCT_STATUS } from './is-unchanged-product';
import { LiveProductRow } from './live-product-row';

/** The place page says every product is unavailable, so availability comes from the product rows. */
export function withProductStatus(
  detail: PlaceDetail,
  rows: readonly LiveProductRow[],
): PlaceDetail {
  const statusById = new Map(rows.map((row) => [String(row.id), row.status]));
  return {
    ...detail,
    products: detail.products.map((product) =>
      statusById.has(product.id)
        ? { ...product, isAvailable: statusById.get(product.id) === LIVE_ACTIVE_PRODUCT_STATUS }
        : product,
    ),
  };
}
