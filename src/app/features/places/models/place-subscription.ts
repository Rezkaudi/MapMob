import { PlacePlan } from './place-plan';
import { PlaceStatus } from './place-status';

export interface PlaceSubscription {
  readonly plan: PlacePlan;
  readonly status: PlaceStatus;
  readonly renewsAt: string;
}
