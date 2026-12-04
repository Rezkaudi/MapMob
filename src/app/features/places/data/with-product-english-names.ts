import { englishTextOf } from '../../../shared/data/english-text-of';
import { PlaceDetail } from '../models/place-detail';
import { LiveProductRow } from './live-product-row';

/** The place page sends products in one language, so the English names come from the product rows. */
export function withProductEnglishNames(
  detail: PlaceDetail,
  rows: readonly LiveProductRow[],
): PlaceDetail {
  const englishById = new Map(
    rows.map((row) => [String(row.id), englishTextOf(row.translations?.['name'])]),
  );
  return {
    ...detail,
    products: detail.products.map((product) => ({
      ...product,
      englishName: product.englishName || englishById.get(product.id) || '',
    })),
  };
}
