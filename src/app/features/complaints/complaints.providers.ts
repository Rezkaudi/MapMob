import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ComplaintHttpRepository } from './data/complaint-http.repository';
import { ComplaintRepository } from './data/complaint.repository';

export function provideComplaintsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ComplaintRepository, useClass: ComplaintHttpRepository },
  ]);
}
