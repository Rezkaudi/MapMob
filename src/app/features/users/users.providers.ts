import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { UserHttpRepository } from './data/user-http.repository';
import { UserRepository } from './data/user.repository';

export function provideUsersFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: UserRepository, useClass: UserHttpRepository },
  ]);
}
