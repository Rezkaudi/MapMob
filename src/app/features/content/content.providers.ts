import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ContentPageHttpRepository } from './data/content-page-http.repository';
import { ContentPageRepository } from './data/content-page.repository';
import { FaqHttpRepository } from './data/faq-http.repository';
import { FaqRepository } from './data/faq.repository';

export function provideContentFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ContentPageRepository, useClass: ContentPageHttpRepository },
    { provide: FaqRepository, useClass: FaqHttpRepository },
  ]);
}
