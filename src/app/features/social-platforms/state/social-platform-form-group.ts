import { FormControl, FormGroup, Validators } from '@angular/forms';
import { webAddress } from '../../../shared/forms/contact-validators';

const NAME_MAX_LENGTH = 60;
const URL_MAX_LENGTH = 255;

export function createSocialPlatformFormGroup() {
  return new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(NAME_MAX_LENGTH)],
    }),
    englishName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(NAME_MAX_LENGTH)],
    }),
    accountUrl: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(URL_MAX_LENGTH), webAddress],
    }),
  });
}

export type SocialPlatformFormGroup = ReturnType<typeof createSocialPlatformFormGroup>;
