import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { AreaHttpRepository } from './data/area-http.repository';
import { AreaRepository } from './data/area.repository';
import { GovernorateHttpRepository } from './data/governorate-http.repository';
import { GovernorateRepository } from './data/governorate.repository';

export function provideRegionsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: GovernorateRepository, useClass: GovernorateHttpRepository },
    { provide: AreaRepository, useClass: AreaHttpRepository },
  ]);
}
