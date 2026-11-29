import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import {
  INVALID_PHONE_MESSAGE,
  MISSING_PHONE_SIGN_IN_FIELDS_MESSAGE,
} from './merchant-auth-messages';

export type PhoneSignInForm = ReturnType<typeof createPhoneSignInForm>;

/** A Syrian mobile number after +963: 9 digits starting with 9. */
const SYRIAN_MOBILE_DIGITS = /^9\d{8}$/;
const LOCAL_TRUNK_PREFIX = '0';

function toMobileDigits(typed: string): string {
  const digits = typed.replace(/\s+/g, '');
  return digits.startsWith(LOCAL_TRUNK_PREFIX) ? digits.slice(1) : digits;
}

function syrianMobileValidator(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) {
    return null;
  }
  return SYRIAN_MOBILE_DIGITS.test(toMobileDigits(control.value)) ? null : { phone: true };
}

export function createPhoneSignInForm() {
  return new FormGroup({
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, syrianMobileValidator],
    }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });
}

/** The one line to show under the form, or null when it may be sent. */
export function describePhoneSignInProblem(form: PhoneSignInForm): string | null {
  const { phone, password } = form.controls;
  if (phone.hasError('required') || password.invalid) {
    return MISSING_PHONE_SIGN_IN_FIELDS_MESSAGE;
  }
  return phone.invalid ? INVALID_PHONE_MESSAGE : null;
}

/** Merchant accounts keep the local form, e.g. "0931234567". */
export function toLocalPhone(typed: string): string {
  return LOCAL_TRUNK_PREFIX + toMobileDigits(typed);
}
