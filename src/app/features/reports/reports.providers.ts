import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ReportsHttpRepository } from './data/reports-http.repository';
import { ReportsRepository } from './data/reports.repository';

export function provideReportsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ReportsRepository, useClass: ReportsHttpRepository },
  ]);
}
