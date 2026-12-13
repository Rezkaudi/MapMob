import { ChoiceOption } from '../../../shared/ui/choice-chips/choice-option';
import { PLAN_REQUEST_STATUS_LABEL } from './plan-request-labels';

export const PLAN_REQUEST_STATUS_CHOICES: readonly ChoiceOption[] = [
  { value: 'pending', label: PLAN_REQUEST_STATUS_LABEL.pending },
  { value: 'approved', label: PLAN_REQUEST_STATUS_LABEL.approved },
  { value: 'rejected', label: PLAN_REQUEST_STATUS_LABEL.rejected },
  { value: null, label: 'الكل' },
];
