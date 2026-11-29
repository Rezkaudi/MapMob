import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { StoryHttpRepository } from './data/story-http.repository';
import { StoryRepository } from './data/story.repository';

export function provideStoriesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: StoryRepository, useClass: StoryHttpRepository },
  ]);
}
