import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AUTH_FIELD_LABEL_CLASSES } from '../../../auth/ui/auth-field-classes';

/** The design writes +966 next to the Syrian flag; the panel uses Syria's real code. */
const SYRIA_DIAL_CODE = '+963';

@Component({
  selector: 'app-auth-phone-field',
  imports: [ReactiveFormsModule],
  templateUrl: './auth-phone-field.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthPhoneField {
  readonly control = input.required<FormControl<string>>();

  protected readonly dialCode = SYRIA_DIAL_CODE;
  protected readonly labelClasses = AUTH_FIELD_LABEL_CLASSES;
}
