import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { DashboardHttpRepository } from './data/dashboard-http.repository';
import { DashboardRepository } from './data/dashboard.repository';

export function provideDashboardFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: DashboardRepository, useClass: DashboardHttpRepository },
  ]);
}
