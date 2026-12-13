import { Routes } from '@angular/router';

const loadSubscriptionHub = () =>
  import('./pages/subscription-hub/subscription-hub').then((m) => m.SubscriptionHub);

export const SUBSCRIPTIONS_ROUTES: Routes = [
  { path: '', loadComponent: loadSubscriptionHub },
  { path: 'requests', loadComponent: loadSubscriptionHub, data: { initialTab: 'requests' } },
];
