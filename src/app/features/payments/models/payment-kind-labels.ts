import { ChoiceOption } from '../../../shared/ui/choice-chips/choice-option';
import { PaymentKind } from './payment-kind';

/** The words of the payments table, its filter and the detail dialog. */
export const PAYMENT_KIND_LABEL: Record<PaymentKind, string> = {
  new: 'اشتراك جديد',
  upgrade: 'ترقية الباقة',
  renewal: 'تجديد الاشتراك',
};

/** Shown when the server sends no payment type. */
export const MISSING_PAYMENT_KIND_LABEL = '—';

/** RTL renders the first option on the right: "الكل" leads, as the filter frame draws it. */
export const PAYMENT_KIND_FILTER_CHOICES: readonly ChoiceOption[] = [
  { value: null, label: 'الكل' },
  { value: 'new', label: PAYMENT_KIND_LABEL.new },
  { value: 'upgrade', label: PAYMENT_KIND_LABEL.upgrade },
  // The filter frame writes the shorter word, so the four chips fit one line.
  { value: 'renewal', label: 'تجديد اشتراك' },
];

export function toPaymentKindLabel(kind: PaymentKind | null): string {
  return kind ? PAYMENT_KIND_LABEL[kind] : MISSING_PAYMENT_KIND_LABEL;
}
