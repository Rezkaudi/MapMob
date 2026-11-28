import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { SlashDatePipe } from '../../../../shared/pipes/slash-date.pipe';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { ErrorState } from '../../../../shared/ui/error-state/error-state';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { PAYMENT_METHOD_LABELS } from '../../models/payment-method-labels';
import { PaymentDetail } from '../../models/payment-detail';
import { toPaymentKindLabel } from '../../models/payment-kind-labels';

/** The centered modal the "detail-payments" frame draws on top of the list, shaped like plan-form-dialog. */
@Component({
  selector: 'app-payment-detail-dialog',
  imports: [AppIcon, ErrorState, Skeleton, SlashDatePipe],
  templateUrl: './payment-detail-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentDetailDialog {
  readonly detail = input.required<PaymentDetail | null>();
  readonly isLoading = input<boolean>(false);
  readonly error = input<string | null>(null);

  readonly closed = output<void>();
  readonly retry = output<void>();

  protected readonly methodLabels = PAYMENT_METHOD_LABELS;

  @HostListener('document:keydown.escape')
  protected closeOnEscape(): void {
    this.closed.emit();
  }

  protected kindLabelOf(detail: PaymentDetail): string {
    return toPaymentKindLabel(detail.kind);
  }
}
