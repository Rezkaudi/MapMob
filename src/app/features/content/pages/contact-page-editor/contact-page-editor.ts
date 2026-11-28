import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { ErrorState } from '../../../../shared/ui/error-state/error-state';
import { FormActionBar } from '../../../../shared/ui/form-action-bar/form-action-bar';
import { FormPageHeading } from '../../../../shared/ui/form-page-heading/form-page-heading';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { ContactPageEditorStore } from '../../state/contact-page-editor.store';
import {
  ContactSocialAccountGroup,
  createContactPageFormGroup,
  createContactSocialAccountGroup,
  fillContactPageForm,
  toContactPageDraft,
} from '../../state/contact-page-form-group';
import { ConfirmDialog } from '../../../../shared/ui/confirm-dialog/confirm-dialog';
import { SocialPlatformAddition } from '../../../social-platforms/models/social-platform-addition';
import { SocialPlatformsStore } from '../../../social-platforms/state/social-platforms.store';
import { SocialPlatformAdder } from '../../../social-platforms/ui/social-platform-adder/social-platform-adder';
import {
  CONTENT_EDITOR_DESCRIPTION,
  CONTENT_EDIT_STEP_LABEL,
  CONTENT_PAGE_NAMES,
  CONTENT_SECTION_LABEL,
} from '../../state/content-page-names';
import { CONTENT_URL } from '../../state/content-page-route';
import { HTTPS_SCHEME_IN_ARABIC } from '../../../../shared/forms/contact-validators';
import { touchedError } from '../../../../shared/forms/touched-error';
import { ContactChannelField } from '../../ui/contact-channel-field/contact-channel-field';
import { ContentFieldLabel } from '../../ui/content-field-label/content-field-label';
import { ContentFormCard } from '../../ui/content-form-card/content-form-card';
import { ContentSaveToasts } from '../../ui/content-save-toasts/content-save-toasts';
import { PageTitleField } from '../../ui/page-title-field/page-title-field';
import { toContactSocialIcon, toContactSocialLabel } from './contact-social-row';

const MESSAGES = {
  introduction: 'اكتب النص التعريفي',
  phone: 'اكتب رقم هاتف صحيح',
  email: 'اكتب بريداً إلكترونياً صحيحاً',
  link: `اكتب رابطاً يبدأ بـ ${HTTPS_SCHEME_IN_ARABIC}`,
};

@Component({
  selector: 'app-contact-page-editor',
  imports: [
    ConfirmDialog,
    ContactChannelField,
    ContentFieldLabel,
    ContentFormCard,
    ContentSaveToasts,
    ErrorState,
    FormActionBar,
    FormPageHeading,
    PageTitleField,
    ReactiveFormsModule,
    Skeleton,
    SocialPlatformAdder,
  ],
  templateUrl: './contact-page-editor.html',
  providers: [ContactPageEditorStore],
  host: { class: 'flex min-h-full flex-col' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageEditor {
  protected readonly store = inject(ContactPageEditorStore);
  protected readonly form = createContactPageFormGroup();
  protected readonly messages = MESSAGES;
  protected readonly accountToRemove = signal<number | null>(null);
  private readonly platformsStore = inject(SocialPlatformsStore);
  private readonly platformsByKey = computed(
    () => new Map(this.platformsStore.platforms().map((platform) => [platform.key, platform])),
  );
  /** The array's value only reaches a computed through its value stream. */
  private readonly accountsValue = toSignal(this.form.controls.socialAccounts.valueChanges, {
    initialValue: [],
  });
  protected readonly usedKeys = computed(() =>
    this.accountsValue().flatMap((account) => (account.platformKey ? [account.platformKey] : [])),
  );
  protected readonly pageName = CONTENT_PAGE_NAMES.contact;
  protected readonly contentUrl = CONTENT_URL;
  protected readonly sectionLabel = CONTENT_SECTION_LABEL;
  protected readonly stepLabel = CONTENT_EDIT_STEP_LABEL;
  protected readonly description = CONTENT_EDITOR_DESCRIPTION;

  constructor() {
    this.store.load();
    effect(() => {
      const page = this.store.page();
      if (page) {
        untracked(() => {
          fillContactPageForm(this.form, page);
          this.form.controls.socialAccounts.updateValueAndValidity();
        });
      }
    });
  }

  protected get introductionError(): string | null {
    return touchedError(this.form.controls.introduction, MESSAGES.introduction);
  }

  protected labelOf(account: ContactSocialAccountGroup): string {
    const key = account.controls.platformKey.value;
    return toContactSocialLabel(key, this.platformsByKey().get(key));
  }

  protected iconOf(account: ContactSocialAccountGroup): string {
    const key = account.controls.platformKey.value;
    return toContactSocialIcon(key, this.platformsByKey().get(key));
  }

  protected addAccount({ platformKey, firstUrl }: SocialPlatformAddition): void {
    this.form.controls.socialAccounts.push(
      createContactSocialAccountGroup({ platformKey, url: firstUrl }),
    );
  }

  protected askToRemove(index: number): void {
    this.accountToRemove.set(index);
  }

  protected confirmRemove(): void {
    const index = this.accountToRemove();
    if (index !== null) {
      this.form.controls.socialAccounts.removeAt(index);
    }
    this.accountToRemove.set(null);
  }

  protected cancelRemove(): void {
    this.accountToRemove.set(null);
  }

  protected publish(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    this.store.save(toContactPageDraft(this.form.getRawValue()));
  }
}
