import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { AdHttpRepository } from './data/ad-http.repository';
import { AdRepository } from './data/ad.repository';

export function provideAdsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: AdRepository, useClass: AdHttpRepository },
  ]);
}
