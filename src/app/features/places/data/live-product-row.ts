/** A row of GET /admin/products: the one admin read that tells a product's real status. */
export interface LiveProductRow {
  readonly id: number | string;
  readonly store_id: number | string;
  readonly name?: string;
  readonly price?: string | number;
  readonly currency_code?: string;
  readonly status?: string;
}
