import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { InboxHttpRepository } from './data/inbox-http.repository';
import { InboxRepository } from './data/inbox.repository';

export function provideInboxFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: InboxRepository, useClass: InboxHttpRepository },
  ]);
}
