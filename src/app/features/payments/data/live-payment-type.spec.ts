import { toLivePaymentType, toPaymentKind } from './live-payment-type';

describe('live payment type', () => {
  it('sends the server word for each kind', () => {
    expect(toLivePaymentType('new')).toBe('new_subscription');
    expect(toLivePaymentType('upgrade')).toBe('plan_upgrade');
    expect(toLivePaymentType('renewal')).toBe('subscription_renewal');
  });

  it('reads the server word back as the kind', () => {
    expect(toPaymentKind('new_subscription')).toBe('new');
    expect(toPaymentKind('plan_upgrade')).toBe('upgrade');
    expect(toPaymentKind('subscription_renewal')).toBe('renewal');
  });

  it('reads an unknown or missing word as no kind', () => {
    expect(toPaymentKind('gift')).toBeNull();
    expect(toPaymentKind(null)).toBeNull();
    expect(toPaymentKind(undefined)).toBeNull();
  });
});
