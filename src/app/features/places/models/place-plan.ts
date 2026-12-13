/** The badge colour of a plan: free, a paid plan, or the dearest one. */
export type PlacePlanTone = 'free' | 'basic' | 'premium';

/** A plan as a place shows it. The server names a place's plan by its slug. */
export interface PlacePlan {
  readonly slug: string;
  readonly name: string;
  readonly tone: PlacePlanTone;
}

export const FREE_PLACE_PLAN: PlacePlan = { slug: 'free', name: 'مجانية', tone: 'free' };
