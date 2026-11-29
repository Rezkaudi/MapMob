import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantProductHttpRepository } from './data/merchant-product-http.repository';
import { MerchantProductRepository } from './data/merchant-product.repository';

export function provideMerchantProductsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantProductRepository, useClass: MerchantProductHttpRepository },
  ]);
}
