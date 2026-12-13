import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { routes } from './app.routes';
import { AuthRepository } from './features/auth/data/auth.repository';
import { AdminAccessRepository } from './features/auth/data/admin-access.repository';
import { InboxRepository } from './features/inbox/data/inbox.repository';
import { AuthStore } from './features/auth/state/auth.store';
import { ComplaintRepository } from './features/complaints/data/complaint.repository';
import { DashboardRepository } from './features/dashboard/data/dashboard.repository';
import { DeliveryPlatformRepository } from './features/delivery-platforms/data/delivery-platform.repository';
import { ContentPageRepository } from './features/content/data/content-page.repository';
import { NotificationRepository } from './features/notifications/data/notification.repository';
import { PaymentRepository } from './features/payments/data/payment.repository';
import { ReportsRepository } from './features/reports/data/reports.repository';
import { AccountRepository } from './features/settings/data/account.repository';
import { StoryRepository } from './features/stories/data/story.repository';
import { PlanRequestRepository } from './features/subscriptions/data/plan-request.repository';
import { SubscriptionRepository } from './features/subscriptions/data/subscription.repository';
import { SAMPLE_PLANS } from './features/subscriptions/testing/plan-samples';

const USER = { id: 'user-admin', name: 'أحمد', role: 'Admin', avatarUrl: null, token: 'token' };

describe('app routes', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: AuthRepository, useValue: { signIn: () => of(USER) } },
        { provide: InboxRepository, useValue: { getNotifications: () => of([]) } },
        {
          provide: AdminAccessRepository,
          useValue: { getAdminAccess: () => of({ isFullAccess: true, permissions: [] }) },
        },
        {
          provide: DashboardRepository,
          useValue: {
            getSummary: () => of(null),
            getActionItems: () => of([]),
            getRecentPlaces: () => of([]),
            getRevenueSeries: () => of([]),
            getGrowthSeries: () => of([]),
          },
        },
        // Feature repositories live in `app.config.ts`, which these route tests do not load.
        {
          provide: PlanRequestRepository,
          useValue: { getRequests: () => of({ items: [], totalCount: 0 }) },
        },
        {
          provide: SubscriptionRepository,
          useValue: {
            getPlans: () => of(SAMPLE_PLANS),
            getSummary: () =>
              of({
                topPlanName: '',
                topPlanSubscriberCount: 0,
                availablePlanCount: 0,
                endingSoonCount: 0,
                activeSubscriberCount: 0,
                activeSubscriberShare: 0,
              }),
            getSubscriptions: () => of({ items: [], totalCount: 0 }),
          },
        },
        {
          provide: DeliveryPlatformRepository,
          useValue: {
            getPlatforms: () => of({ items: [], totalCount: 0 }),
            getSummary: () =>
              of({
                referralCount: 0,
                mostUsedPlatform: null,
                linkedStoreCount: 0,
                activeCount: 0,
                platformCount: 0,
              }),
          },
        },
        {
          provide: StoryRepository,
          useValue: {
            getStories: () => of({ items: [], totalCount: 0 }),
            getSummary: () =>
              of({ storyCount: 0, activeCount: 0, hiddenCount: 0, expiredCount: 0, viewCount: 0 }),
          },
        },
        {
          provide: PaymentRepository,
          useValue: {
            getPayments: () => of({ items: [], totalCount: 0 }),
            getSummary: () =>
              of({ transactionCount: 0, todayTotals: [], monthTotals: [], cumulativeTotals: [] }),
          },
        },
        {
          provide: NotificationRepository,
          useValue: {
            getNotifications: () => of({ items: [], totalCount: 0 }),
            getSummary: () => of({ totalCount: 0, sentCount: 0, scheduledCount: 0, draftCount: 0 }),
          },
        },
        { provide: ContentPageRepository, useValue: { getPages: () => of([]) } },
        {
          provide: ComplaintRepository,
          useValue: {
            getComplaints: () => of({ items: [], totalCount: 0 }),
            getSummary: () =>
              of({
                totalCount: 0,
                newCount: 0,
                inReviewCount: 0,
                resolvedCount: 0,
                rejectedCount: 0,
              }),
          },
        },
        {
          provide: AccountRepository,
          useValue: {
            getProfile: () => of({ fullName: 'خولة محمد', email: 'k@mapmob.com', roleName: '' }),
          },
        },
        {
          provide: ReportsRepository,
          useValue: {
            getCategoryShares: () => of([]),
            getGovernorateActivities: () => of([]),
            getGrowthSeries: () => of([]),
            getUsageMetrics: () => of([]),
            getRevenueSeries: () => of([]),
          },
        },
      ],
    });
  });

  function signIn(): void {
    TestBed.inject(AuthStore).signIn({ email: 'admin@admin.com', password: 'admin' });
  }

  it('sends a signed-out visitor to the login page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/dashboard');

    expect(TestBed.inject(Location).path()).toBe('/login?role=admin');
  });

  it('sends the root URL of a signed-out visitor to the login page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');

    expect(TestBed.inject(Location).path()).toBe('/login?role=admin');
  });

  it('sends an unknown URL to the not-found page', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/there-is-no-such-page');

    expect(TestBed.inject(Location).path()).toBe('/admin/not-found');
    expect(harness.fixture.nativeElement.textContent).toContain('الصفحة غير موجودة');
  });

  it('sends a nav link with no feature behind it to the not-found page', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/profile');

    expect(TestBed.inject(Location).path()).toBe('/admin/not-found');
  });

  it('renders the not-found page inside the admin shell', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/content');

    const el = harness.fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-sidebar')).toBeTruthy();
    expect(el.querySelector('app-top-bar')).toBeTruthy();
  });

  it('serves the subscriptions page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/subscriptions');

    expect(TestBed.inject(Location).path()).toBe('/admin/subscriptions');
    expect(harness.fixture.nativeElement.querySelector('app-subscription-hub')).toBeTruthy();
  });

  it('opens the subscriptions page on the plan requests tab from the bell link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/subscriptions/requests');

    const selectedTab = harness.fixture.nativeElement.querySelector('[aria-selected="true"]');
    expect(selectedTab?.textContent).toContain('طلبات تغيير الباقة');
  });

  it('serves the payments page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/payments');

    expect(TestBed.inject(Location).path()).toBe('/admin/payments');
    expect(harness.fixture.nativeElement.querySelector('app-payment-list')).toBeTruthy();
  });

  it('serves the delivery platforms page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/delivery-platforms');

    expect(TestBed.inject(Location).path()).toBe('/admin/delivery-platforms');
    expect(harness.fixture.nativeElement.querySelector('app-delivery-platform-list')).toBeTruthy();
  });

  it('serves the stories page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/stories');

    expect(TestBed.inject(Location).path()).toBe('/admin/stories');
    expect(harness.fixture.nativeElement.querySelector('app-story-list')).toBeTruthy();
  });

  it('serves the reports page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/reports');

    expect(TestBed.inject(Location).path()).toBe('/admin/reports');
    expect(harness.fixture.nativeElement.querySelector('app-report-overview')).toBeTruthy();
  });

  it('serves the notifications page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/notifications');

    expect(TestBed.inject(Location).path()).toBe('/admin/notifications');
    expect(harness.fixture.nativeElement.querySelector('app-notification-list')).toBeTruthy();
  });

  it('serves the inbox behind the top-bar bell', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/inbox');

    expect(TestBed.inject(Location).path()).toBe('/admin/inbox');
    expect(harness.fixture.nativeElement.querySelector('app-inbox')).toBeTruthy();
  });

  it('serves the complaints page behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/complaints');

    expect(TestBed.inject(Location).path()).toBe('/admin/complaints');
    expect(harness.fixture.nativeElement.querySelector('app-complaint-list')).toBeTruthy();
  });

  it('serves the content pages list behind its nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/content');

    expect(TestBed.inject(Location).path()).toBe('/admin/content');
    expect(harness.fixture.nativeElement.querySelector('app-content-page-list')).toBeTruthy();
  });

  it('opens the account tab behind the settings nav link', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/settings');

    expect(TestBed.inject(Location).path()).toBe('/admin/settings/account');
    const element = harness.fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-settings-layout app-account-settings')).toBeTruthy();
  });

  it('serves the not-found page directly', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/not-found');

    expect(harness.fixture.nativeElement.querySelector('app-not-found')).toBeTruthy();
  });

  it('opens the admin home at /admin/dashboard from the root URL', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');

    expect(TestBed.inject(Location).path()).toBe('/admin/dashboard');
  });

  it('opens /admin/dashboard from a bare /admin', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');

    expect(TestBed.inject(Location).path()).toBe('/admin/dashboard');
  });

  it('forwards an old unprefixed link to its /admin page, so bookmarks keep working', async () => {
    signIn();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/subscriptions');

    expect(TestBed.inject(Location).path()).toBe('/admin/subscriptions');
    expect(harness.fixture.nativeElement.querySelector('app-subscription-hub')).toBeTruthy();
  });
});
