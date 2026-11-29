import { EnvironmentProviders, Provider, makeEnvironmentProviders } from '@angular/core';
import { AccountRepository } from '../settings/data/account.repository';
import { OwnerAccountHttpRepository } from './data/owner-account-http.repository';
import { OwnerAccountRepository } from './data/owner-account.repository';

export function provideMerchantSettingsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: OwnerAccountRepository, useClass: OwnerAccountHttpRepository },
  ]);
}

/** The shared account forms ask for AccountRepository; on the merchant route that is the owner's. */
export const OWNER_ACCOUNT_ROUTE_PROVIDERS: Provider[] = [
  { provide: AccountRepository, useExisting: OwnerAccountRepository },
];
