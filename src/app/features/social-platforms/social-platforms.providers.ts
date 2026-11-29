import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { SocialPlatformHttpRepository } from './data/social-platform-http.repository';
import { SocialPlatformRepository } from './data/social-platform.repository';

export function provideSocialPlatformsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SocialPlatformRepository, useClass: SocialPlatformHttpRepository },
  ]);
}
