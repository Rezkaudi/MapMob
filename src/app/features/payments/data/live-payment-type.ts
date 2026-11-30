import { PaymentKind } from '../models/payment-kind';

/** The server's own word for each kind of payment. */
const LIVE_PAYMENT_TYPE: Record<PaymentKind, string> = {
  new: 'new_subscription',
  upgrade: 'plan_upgrade',
  renewal: 'subscription_renewal',
};

export function toLivePaymentType(kind: PaymentKind): string {
  return LIVE_PAYMENT_TYPE[kind];
}

export function toPaymentKind(liveType: string | null | undefined): PaymentKind | null {
  const match = (Object.keys(LIVE_PAYMENT_TYPE) as PaymentKind[]).find(
    (kind) => LIVE_PAYMENT_TYPE[kind] === liveType,
  );
  return match ?? null;
}
