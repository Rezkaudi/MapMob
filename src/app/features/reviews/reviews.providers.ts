import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ReviewHttpRepository } from './data/review-http.repository';
import { ReviewRepository } from './data/review.repository';

export function provideReviewsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ReviewRepository, useClass: ReviewHttpRepository },
  ]);
}
