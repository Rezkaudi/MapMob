import { DateRange } from '../../../shared/models/date-range';
import { PaymentCurrency } from './payment-currency';
import { PaymentMethod } from '../../../shared/models/payment-method';
import { PaymentKind } from './payment-kind';

/** What the filter panel applies. `null`/empty and an open range mean "الكل". */
export interface PaymentFilters {
  readonly companyName: string;
  readonly kind: PaymentKind | null;
  readonly paymentMethod: PaymentMethod | null;
  readonly currency: PaymentCurrency | null;
  readonly paidOn: DateRange;
}

export const NO_PAYMENT_FILTERS: PaymentFilters = {
  companyName: '',
  kind: null,
  paymentMethod: null,
  currency: null,
  paidOn: { from: null, to: null },
};
