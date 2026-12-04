import { LiveTranslations } from '../../../shared/data/live-translations';

/** A row of GET /admin/products: the admin read that tells a product's real status and both names. */
export interface LiveProductRow {
  readonly id: number | string;
  readonly store_id: number | string;
  readonly name?: string;
  readonly price?: string | number;
  readonly currency_code?: string;
  readonly status?: string;
  readonly orderUrl?: string | null;
  readonly translations?: LiveTranslations | null;
}
