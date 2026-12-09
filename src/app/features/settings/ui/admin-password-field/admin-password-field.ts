import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { createRandomPassword } from '../../../../shared/security/random-password';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { PasswordVisibilityToggle } from '../../../../shared/ui/password-visibility-toggle/password-visibility-toggle';
import { SETTINGS_DIALOG_PASSWORD_CLASSES } from '../settings-control-classes';
import { SettingsDialogField } from '../settings-dialog-field/settings-dialog-field';

/** The password a new admin signs in with: hidden, with an eye and a button that makes one. */
@Component({
  selector: 'app-admin-password-field',
  imports: [AppIcon, PasswordVisibilityToggle, ReactiveFormsModule, SettingsDialogField],
  templateUrl: './admin-password-field.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminPasswordField {
  readonly control = input.required<FormControl<string>>();
  readonly error = input<string | null>(null);

  protected readonly inputClasses = SETTINGS_DIALOG_PASSWORD_CLASSES;
  protected readonly isPasswordVisible = signal(false);

  /** Shown at once, so the admin can copy it to the new team member. */
  protected generatePassword(): void {
    const control = this.control();
    control.setValue(createRandomPassword());
    control.markAsDirty();
    control.markAsTouched();
    this.isPasswordVisible.set(true);
  }
}
