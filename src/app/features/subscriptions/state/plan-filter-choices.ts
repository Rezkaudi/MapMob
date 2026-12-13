import { ChoiceOption } from '../../../shared/ui/choice-chips/choice-option';
import { PackagePlan } from '../models/package-plan';

const ALL_LABEL = 'الكل';

/** A free place has no subscription record, so only paid plans can narrow the records. */
export function toPlanFilterChoices(plans: readonly PackagePlan[]): readonly ChoiceOption[] {
  return [
    { value: null, label: ALL_LABEL },
    ...plans
      .filter((plan) => plan.tier !== 'free')
      .map((plan) => ({ value: plan.slug, label: plan.name })),
  ];
}
