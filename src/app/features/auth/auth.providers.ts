import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { AdminAccessHttpRepository } from './data/admin-access-http.repository';
import { AdminAccessRepository } from './data/admin-access.repository';
import { AuthHttpRepository } from './data/auth-http.repository';
import { AuthRepository } from './data/auth.repository';

export function provideAuthFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: AuthRepository, useClass: AuthHttpRepository },
    { provide: AdminAccessRepository, useClass: AdminAccessHttpRepository },
  ]);
}
