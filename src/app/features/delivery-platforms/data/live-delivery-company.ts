/** One row of `/admin/stores`, as the company picker reads it. */
export interface LiveDeliveryCompanyRow {
  readonly id: string;
  readonly name: string;
  readonly logoUrl: string | null;
}
