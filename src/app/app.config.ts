import { LOCALE_ID, ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import localeAr from '@angular/common/locales/ar';

import { routes } from './app.routes';
import { provideApiBaseUrl } from './core/config/api-base-url';
import { provideMerchantSupportUrl } from './core/config/merchant-support-url';
import { provideUseMockApi } from './core/config/use-mock-api';
import { apiErrorInterceptor } from './core/http/api-error.interceptor';
import { writeLockInterceptor } from './core/http/write-lock.interceptor';
import { authTokenInterceptor } from './features/auth/data/auth-token.interceptor';
import { sessionExpiryInterceptor } from './features/auth/data/session-expiry.interceptor';
import { provideAdsFeature } from './features/ads/ads.providers';
import { provideAuthFeature } from './features/auth/auth.providers';
import { provideCategoriesFeature } from './features/categories/categories.providers';
import { provideComplaintsFeature } from './features/complaints/complaints.providers';
import { provideContentFeature } from './features/content/content.providers';
import { provideDashboardFeature } from './features/dashboard/dashboard.providers';
import { provideDeliveryPlatformsFeature } from './features/delivery-platforms/delivery-platforms.providers';
import { provideGamesFeature } from './features/games/games.providers';
import { provideInboxFeature } from './features/inbox/inbox.providers';
import { provideMerchantAuthFeature } from './features/merchant-auth/merchant-auth.providers';
import { provideMerchantMediaFeature } from './features/merchant-media/merchant-media.providers';
import { provideMerchantNotificationsFeature } from './features/merchant-notifications/merchant-notifications.providers';
import { provideMerchantOffersFeature } from './features/merchant-offers/merchant-offers.providers';
import { provideMerchantOverviewFeature } from './features/merchant-overview/merchant-overview.providers';
import { provideMerchantProductsFeature } from './features/merchant-products/merchant-products.providers';
import { provideMerchantSettingsFeature } from './features/merchant-settings/merchant-settings.providers';
import { provideMerchantStoriesFeature } from './features/merchant-stories/merchant-stories.providers';
import { provideMerchantStoreFeature } from './features/merchant-store/merchant-store.providers';
import { provideMerchantSubscriptionFeature } from './features/merchant-subscription/merchant-subscription.providers';
import { provideMerchantReviewsFeature } from './features/merchant-reviews/merchant-reviews.providers';
import { provideNotificationsFeature } from './features/notifications/notifications.providers';
import { provideOffersFeature } from './features/offers/offers.providers';
import { providePaymentsFeature } from './features/payments/payments.providers';
import { providePlacesFeature } from './features/places/places.providers';
import { provideSocialPlatformsFeature } from './features/social-platforms/social-platforms.providers';
import { provideReportsFeature } from './features/reports/reports.providers';
import { provideRegionsFeature } from './features/regions/regions.providers';
import { provideReviewsFeature } from './features/reviews/reviews.providers';
import { provideSettingsFeature } from './features/settings/settings.providers';
import { provideStoriesFeature } from './features/stories/stories.providers';
import { provideSubscriptionsFeature } from './features/subscriptions/subscriptions.providers';
import { provideUsersFeature } from './features/users/users.providers';

registerLocaleData(localeAr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    // The error interceptor sees the 401 only after the session check.
    provideHttpClient(
      withFetch(),
      withInterceptors([
        writeLockInterceptor,
        apiErrorInterceptor,
        authTokenInterceptor,
        sessionExpiryInterceptor,
      ]),
    ),
    { provide: LOCALE_ID, useValue: 'ar' },
    provideApiBaseUrl(),
    provideUseMockApi(),
    provideMerchantSupportUrl(),
    provideAdsFeature(),
    provideComplaintsFeature(),
    provideContentFeature(),
    provideInboxFeature(),
    provideNotificationsFeature(),
    provideOffersFeature(),
    providePaymentsFeature(),
    provideDeliveryPlatformsFeature(),
    provideGamesFeature(),
    provideReportsFeature(),
    provideReviewsFeature(),
    provideSettingsFeature(),
    provideStoriesFeature(),
    provideSubscriptionsFeature(),
    provideDashboardFeature(),
    provideUsersFeature(),
    provideRegionsFeature(),
    provideCategoriesFeature(),
    providePlacesFeature(),
    provideSocialPlatformsFeature(),
    provideAuthFeature(),
    provideMerchantAuthFeature(),
    provideMerchantOverviewFeature(),
    provideMerchantStoreFeature(),
    provideMerchantProductsFeature(),
    provideMerchantOffersFeature(),
    provideMerchantStoriesFeature(),
    provideMerchantMediaFeature(),
    provideMerchantSettingsFeature(),
    provideMerchantNotificationsFeature(),
    provideMerchantSubscriptionFeature(),
    provideMerchantReviewsFeature(),
  ],
};
