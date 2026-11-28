import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { isMockApiUsed } from '../../core/config/mock-api-switch';
import { SocialPlatformHttpRepository } from './data/social-platform-http.repository';
import { SocialPlatformMockRepository } from './data/social-platform-mock.repository';
import { SocialPlatformRepository } from './data/social-platform.repository';

/** ⚠ The mock branch is temporary — delete it and the mock files once the API exists. */
export function provideSocialPlatformsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: SocialPlatformRepository,
      useClass: isMockApiUsed('social-platforms')
        ? SocialPlatformMockRepository
        : SocialPlatformHttpRepository,
    },
  ]);
}
