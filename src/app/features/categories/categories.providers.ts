import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { CategoryHttpRepository } from './data/category-http.repository';
import { CategoryRepository } from './data/category.repository';

export function provideCategoriesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: CategoryRepository, useClass: CategoryHttpRepository },
  ]);
}
