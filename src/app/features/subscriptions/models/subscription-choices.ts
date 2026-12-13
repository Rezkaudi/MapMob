import { ChoiceOption } from '../../../shared/ui/choice-chips/choice-option';
import { SUBSCRIPTION_STATUS_LABEL } from './subscription-status-label';

const ALL_LABEL = 'الكل';

export const SUBSCRIPTION_STATUS_CHOICES: readonly ChoiceOption[] = [
  { value: null, label: ALL_LABEL },
  { value: 'active', label: SUBSCRIPTION_STATUS_LABEL.active },
  { value: 'paused', label: SUBSCRIPTION_STATUS_LABEL.paused },
  { value: 'expired', label: SUBSCRIPTION_STATUS_LABEL.expired },
];
