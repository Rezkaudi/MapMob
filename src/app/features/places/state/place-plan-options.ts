import { FREE_PLACE_PLAN, PlacePlan } from '../models/place-plan';
import { FREE_PLAN_LIMITS, PlacePlanChoice, PlacePlanLimits } from '../models/place-plan-choice';

const NO_CAPS: PlacePlanLimits = {
  products: Number.POSITIVE_INFINITY,
  images: Number.POSITIVE_INFINITY,
  videos: Number.POSITIVE_INFINITY,
};
const FREE_CHOICE: PlacePlanChoice = { ...FREE_PLACE_PLAN, limits: FREE_PLAN_LIMITS };

/** The plans the form offers; a plan the place has but the list lacks stays, uncapped. */
export function listPlanChoices(
  choices: readonly PlacePlanChoice[],
  current: PlacePlan | null,
): readonly PlacePlanChoice[] {
  const offered = choices.length ? choices : [FREE_CHOICE];
  if (!current || offered.some((choice) => choice.slug === current.slug)) {
    return offered;
  }
  return [...offered, { ...current, limits: NO_CAPS }];
}

export function findPlanChoice(choices: readonly PlacePlanChoice[], slug: string): PlacePlanChoice {
  return choices.find((choice) => choice.slug === slug) ?? FREE_CHOICE;
}
