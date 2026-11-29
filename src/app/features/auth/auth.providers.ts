import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { AuthHttpRepository } from './data/auth-http.repository';
import { AuthRepository } from './data/auth.repository';

export function provideAuthFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: AuthRepository, useClass: AuthHttpRepository },
  ]);
}
