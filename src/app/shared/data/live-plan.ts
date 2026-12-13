export interface LivePlan {
  readonly id: number;
  readonly name: string;
  readonly slug: string;
  readonly price: number;
  /** Missing on older plans. */
  readonly yearly_price?: number | null;
  readonly currency_code: string;
  readonly duration_days: number;
  readonly max_ads: number | null;
  readonly max_offers: number | null;
  readonly max_products: number | null;
  readonly max_images: number | null;
  /** Missing on older plans, which cap pictures and videos together. */
  readonly max_videos?: number | null;
  /** Missing on older plans. */
  readonly limit_active_stories?: number | null;
  readonly features: readonly string[] | null;
  readonly is_active: boolean;
  /** Asked of the server; missing today. */
  readonly subscriberCount?: number;
  readonly sort_order: number;
  readonly created_at: string;
}
