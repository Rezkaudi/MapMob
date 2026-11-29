import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { PaymentHttpRepository } from './data/payment-http.repository';
import { PaymentRepository } from './data/payment.repository';

export function providePaymentsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: PaymentRepository, useClass: PaymentHttpRepository },
  ]);
}
