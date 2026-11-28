import { WEB_ADDRESS_MESSAGE } from '../../../shared/forms/contact-validators';
import { SocialPlatformFormGroup } from './social-platform-form-group';

export type SocialPlatformTextField = 'name' | 'englishName' | 'accountUrl';

type ErrorMessages = Partial<Record<'required' | 'maxlength' | 'pattern', string>>;

export const MISSING_ICON_MESSAGE = 'أضف أيقونة المنصة';

/** Checked in this order, so an empty field is asked for before its shape is judged. */
const MESSAGES: Record<SocialPlatformTextField, ErrorMessages> = {
  name: { required: 'أدخل اسم وسيلة التواصل بالعربية', maxlength: 'الاسم 60 حرفاً كحد أقصى' },
  englishName: { maxlength: 'الاسم 60 حرفاً كحد أقصى' },
  accountUrl: {
    required: 'أدخل رابط الحساب الرسمي',
    maxlength: 'الرابط 255 حرفاً كحد أقصى',
    pattern: WEB_ADDRESS_MESSAGE,
  },
};

export type SocialPlatformFieldErrors = Readonly<Record<SocialPlatformTextField, string | null>>;

/** The message under each field, shown once the admin has been there or pressed add. */
export function findSocialPlatformFieldErrors(
  form: SocialPlatformFormGroup,
): SocialPlatformFieldErrors {
  const findError = (field: SocialPlatformTextField): string | null => {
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
  return {
    name: findError('name'),
    englishName: findError('englishName'),
    accountUrl: findError('accountUrl'),
  };
}
