import { DeliveryPlatformFormGroup } from './delivery-platform-form-group';

export type DeliveryPlatformField = 'companyId' | 'sortOrder';

type ErrorMessages = Partial<Record<'required' | 'pattern', string>>;

const MESSAGES: Record<DeliveryPlatformField, ErrorMessages> = {
  companyId: { required: 'اختر شركة التوصيل' },
  sortOrder: { pattern: 'أدخل رقماً صحيحاً من 1 فأكثر' },
};

export type DeliveryPlatformFieldErrors = Readonly<Record<DeliveryPlatformField, string | null>>;

/** The message under each field, shown only once the admin has been there or pressed save. */
export function findDeliveryPlatformFieldErrors(
  form: DeliveryPlatformFormGroup,
): DeliveryPlatformFieldErrors {
  const findError = (field: DeliveryPlatformField): string | null => {
    const control = form.controls[field];
    if (!control.touched || control.valid) {
      return null;
    }
    const messages = MESSAGES[field];
    const failed = (Object.keys(messages) as (keyof ErrorMessages)[]).find((kind) =>
      control.hasError(kind),
    );
    return failed ? (messages[failed] ?? null) : null;
  };
  return { companyId: findError('companyId'), sortOrder: findError('sortOrder') };
}
