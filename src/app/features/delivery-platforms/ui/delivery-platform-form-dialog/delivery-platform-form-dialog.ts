import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormMode } from '../../../../shared/models/form-mode';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { FieldLabel } from '../../../../shared/ui/field-label/field-label';
import { FormDialogFrame } from '../../../../shared/ui/form-dialog-frame/form-dialog-frame';
import { Spinner } from '../../../../shared/ui/spinner/spinner';
import { DeliveryPlatformDraft } from '../../models/delivery-platform-draft';
import { DELIVERY_PLATFORM_STATUS_LABEL } from '../../models/delivery-platform-status';
import { DeliveryCompaniesStore } from '../../state/delivery-companies.store';
import { findDeliveryPlatformFieldErrors } from '../../state/delivery-platform-field-errors';
import {
  createDeliveryPlatformFormGroup,
  readDeliveryPlatformDraft,
} from '../../state/delivery-platform-form-group';
import { DELIVERY_PLATFORM_FORM_COPY } from '../delivery-platform-dialog-copy';

const STATUS_CHOICES = (
  Object.keys(DELIVERY_PLATFORM_STATUS_LABEL) as (keyof typeof DELIVERY_PLATFORM_STATUS_LABEL)[]
).map((value) => ({ value, label: DELIVERY_PLATFORM_STATUS_LABEL[value] }));

const PICK_PROMPT = 'اختر الشركة';
const LOADING_PROMPT = 'جاري تحميل الشركات...';

@Component({
  selector: 'app-delivery-platform-form-dialog',
  imports: [AppIcon, FieldLabel, FormDialogFrame, ReactiveFormsModule, Spinner],
  templateUrl: './delivery-platform-form-dialog.html',
  providers: [DeliveryCompaniesStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryPlatformFormDialog {
  readonly mode = input.required<FormMode>();
  /** `null` opens an empty add dialog. */
  readonly initialDraft = input.required<DeliveryPlatformDraft | null>();
  /** Shown as the position placeholder and used when that box is left empty. */
  readonly suggestedSortOrder = input.required<number>();
  /** The locked company an edit shows. */
  readonly companyName = input<string | null>(null);
  readonly isBusy = input<boolean>(false);
  readonly submitted = output<DeliveryPlatformDraft>();
  readonly cancelled = output<void>();

  protected readonly companies = inject(DeliveryCompaniesStore);
  protected readonly statusChoices = STATUS_CHOICES;
  protected readonly copy = computed(() => DELIVERY_PLATFORM_FORM_COPY[this.mode()]);
  protected readonly isEditing = computed(() => this.mode() === 'edit');
  protected readonly form = computed(() => createDeliveryPlatformFormGroup(this.initialDraft()));
  protected readonly companyPrompt = computed(() =>
    this.companies.isLoading() ? LOADING_PROMPT : PICK_PROMPT,
  );
  /** The add dialog cannot pick while the list loads or when it has nothing to offer. */
  protected readonly cannotPickCompany = computed(
    () => this.companies.isLoading() || this.companies.options().length === 0,
  );
  /** Goes up on every change of the form, so the OnPush messages follow it. */
  private readonly formVersion = signal(0);
  protected readonly errors = computed(() => {
    this.formVersion();
    return findDeliveryPlatformFieldErrors(this.form());
  });

  constructor() {
    effect(() => {
      if (!this.isEditing()) {
        untracked(() => this.companies.load());
      }
    });
    effect(() => {
      const company = this.form().controls.companyId;
      if (this.isEditing()) {
        return;
      }
      if (this.cannotPickCompany()) {
        company.disable();
      } else {
        company.enable();
      }
    });
    effect((onCleanup) => {
      const subscription = this.form().events.subscribe(() =>
        this.formVersion.update((version) => version + 1),
      );
      onCleanup(() => subscription.unsubscribe());
    });
  }

  protected submit(): void {
    const form = this.form();
    form.markAllAsTouched();
    const hasNoCompanyToPick = !this.isEditing() && this.cannotPickCompany();
    if (form.invalid || this.isBusy() || hasNoCompanyToPick) {
      return;
    }
    this.submitted.emit(readDeliveryPlatformDraft(form, this.suggestedSortOrder()));
  }
}
