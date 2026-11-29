import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { DeliveryPlatformHttpRepository } from './data/delivery-platform-http.repository';
import { DeliveryPlatformRepository } from './data/delivery-platform.repository';

export function provideDeliveryPlatformsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: DeliveryPlatformRepository, useClass: DeliveryPlatformHttpRepository },
  ]);
}
