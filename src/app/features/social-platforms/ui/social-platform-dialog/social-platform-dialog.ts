import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ICON_HINT, ICON_RULES } from '../../../../shared/files/icon-rules';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { FieldLabel } from '../../../../shared/ui/field-label/field-label';
import { FormDialogFrame } from '../../../../shared/ui/form-dialog-frame/form-dialog-frame';
import { PlatformLogoField } from '../../../../shared/ui/platform-logo-field/platform-logo-field';
import { Spinner } from '../../../../shared/ui/spinner/spinner';
import { SocialPlatformDraft } from '../../models/social-platform-draft';
import {
  MISSING_ICON_MESSAGE,
  findSocialPlatformFieldErrors,
} from '../../state/social-platform-field-errors';
import { createSocialPlatformFormGroup } from '../../state/social-platform-form-group';

/** "إضافة وسيلة تواصل جديدة": a new platform for the shared list, with its first account link. */
@Component({
  selector: 'app-social-platform-dialog',
  imports: [AppIcon, FieldLabel, FormDialogFrame, PlatformLogoField, ReactiveFormsModule, Spinner],
  templateUrl: './social-platform-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialPlatformDialog {
  readonly isBusy = input<boolean>(false);
  readonly submitted = output<SocialPlatformDraft>();
  readonly cancelled = output<void>();

  protected readonly iconHint = ICON_HINT;
  protected readonly iconRules = ICON_RULES;
  protected readonly form = createSocialPlatformFormGroup();
  private readonly iconFile = signal<File | null>(null);
  private readonly hasTriedToSubmit = signal(false);
  /** Goes up on every change of the form, so the OnPush messages follow it. */
  private readonly formVersion = signal(0);
  protected readonly errors = computed(() => {
    this.formVersion();
    return findSocialPlatformFieldErrors(this.form);
  });
  protected readonly iconError = computed(() =>
    this.hasTriedToSubmit() && !this.iconFile() ? MISSING_ICON_MESSAGE : null,
  );

  constructor() {
    effect((onCleanup) => {
      const subscription = this.form.events.subscribe(() =>
        this.formVersion.update((version) => version + 1),
      );
      onCleanup(() => subscription.unsubscribe());
    });
  }

  protected onIconPicked(file: File): void {
    this.iconFile.set(file);
  }

  protected onIconRemoved(): void {
    this.iconFile.set(null);
  }

  protected submit(): void {
    this.hasTriedToSubmit.set(true);
    this.form.markAllAsTouched();
    const iconFile = this.iconFile();
    if (this.form.invalid || !iconFile || this.isBusy()) {
      return;
    }
    const { name, englishName, accountUrl } = this.form.getRawValue();
    this.submitted.emit({
      name: name.trim(),
      englishName: englishName.trim(),
      iconFile,
      accountUrl: accountUrl.trim(),
    });
  }
}
