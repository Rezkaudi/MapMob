import { PlanChangeKind } from './plan-change-kind';

/** Renewal opens from the hero, so a card never offers it. */
export type PlanActionKind = Exclude<PlanChangeKind, 'renewal'> | 'current' | 'pending';

/** The button at the foot of a plan card. */
export interface PlanAction {
  readonly kind: PlanActionKind;
  readonly label: string;
  readonly isDisabled: boolean;
}
