import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { OwnerReviewsHttpRepository } from './data/owner-reviews-http.repository';
import { OwnerReviewsRepository } from './data/owner-reviews.repository';

export function provideMerchantReviewsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: OwnerReviewsRepository, useClass: OwnerReviewsHttpRepository },
  ]);
}
