import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { AdminsHttpRepository } from './data/admins-http.repository';
import { AdminsRepository } from './data/admins.repository';
import { RolesHttpRepository } from './data/roles-http.repository';
import { RolesRepository } from './data/roles.repository';
import { AccountHttpRepository } from './data/account-http.repository';
import { AccountRepository } from './data/account.repository';
import { NotificationAlertsHttpRepository } from './data/notification-alerts-http.repository';
import { NotificationAlertsRepository } from './data/notification-alerts.repository';
import { PaymentMethodsHttpRepository } from './data/payment-methods-http.repository';
import { PaymentMethodsRepository } from './data/payment-methods.repository';
import { PlatformSettingsHttpRepository } from './data/platform-settings-http.repository';
import { PlatformSettingsRepository } from './data/platform-settings.repository';

export function provideSettingsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: AccountRepository, useClass: AccountHttpRepository },
    { provide: PlatformSettingsRepository, useClass: PlatformSettingsHttpRepository },
    { provide: NotificationAlertsRepository, useClass: NotificationAlertsHttpRepository },
    { provide: PaymentMethodsRepository, useClass: PaymentMethodsHttpRepository },
    { provide: AdminsRepository, useClass: AdminsHttpRepository },
    { provide: RolesRepository, useClass: RolesHttpRepository },
  ]);
}
