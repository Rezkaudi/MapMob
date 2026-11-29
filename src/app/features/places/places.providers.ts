import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { PlaceHttpRepository } from './data/place-http.repository';
import { PlaceRepository } from './data/place.repository';

export function providePlacesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: PlaceRepository, useClass: PlaceHttpRepository },
  ]);
}
