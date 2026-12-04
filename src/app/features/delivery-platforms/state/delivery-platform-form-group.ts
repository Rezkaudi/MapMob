import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DeliveryPlatformDraft } from '../models/delivery-platform-draft';
import { DeliveryPlatformStatus } from '../models/delivery-platform-status';

const SORT_ORDER_PATTERN = /^[1-9]\d{0,3}$/;
const NO_COMPANY = '';

export type DeliveryPlatformFormGroup = FormGroup<{
  companyId: FormControl<string>;
  status: FormControl<DeliveryPlatformStatus>;
  /** Text, so an empty box means "use the suggested position". */
  sortOrder: FormControl<string>;
}>;

/** `null` opens the add form; an edit keeps its company, so that box is locked. */
export function createDeliveryPlatformFormGroup(
  draft: DeliveryPlatformDraft | null,
): DeliveryPlatformFormGroup {
  return new FormGroup({
    companyId: new FormControl(
      { value: draft?.companyId ?? NO_COMPANY, disabled: draft !== null },
      { nonNullable: true, validators: [Validators.required] },
    ),
    status: new FormControl<DeliveryPlatformStatus>(draft?.status ?? 'active', {
      nonNullable: true,
    }),
    sortOrder: new FormControl(draft ? String(draft.sortOrder) : '', {
      nonNullable: true,
      validators: [Validators.pattern(SORT_ORDER_PATTERN)],
    }),
  });
}

export function readDeliveryPlatformDraft(
  form: DeliveryPlatformFormGroup,
  suggestedSortOrder: number,
): DeliveryPlatformDraft {
  const value = form.getRawValue();
  const sortOrder = value.sortOrder.trim();
  return {
    companyId: value.companyId || null,
    status: value.status,
    sortOrder: sortOrder ? Number(sortOrder) : suggestedSortOrder,
  };
}
