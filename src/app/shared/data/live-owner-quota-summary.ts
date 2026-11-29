/** The plan and quota part of every GET /owner/<things>/summary. */
export interface LiveOwnerQuotaSummary {
  readonly plan: { readonly id: string; readonly name: string } | null;
  /** `used` is what the server counts against `limit`. */
  readonly quota: { readonly limit: number; readonly used: number };
}
