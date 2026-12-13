import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { PagedResult } from '../../../../core/models/paged-result';
import { PlanRequestRepository } from '../../data/plan-request.repository';
import { SubscriptionRepository } from '../../data/subscription.repository';
import { PlanRequest } from '../../models/plan-request';
import { PlanRequestQuery } from '../../models/plan-request-query';
import { SubscriptionSummary } from '../../models/subscription-summary';
import { buildPlanRequest } from '../../testing/plan-request-samples';
import { SAMPLE_PLANS } from '../../testing/plan-samples';
import { SubscriptionHub } from './subscription-hub';

const SUMMARY: SubscriptionSummary = {
  topPlanName: 'كاش',
  topPlanSubscriberCount: 1,
  availablePlanCount: 3,
  endingSoonCount: 0,
  activeSubscriberCount: 1,
  activeSubscriberShare: 1,
};

class FakeSubscriptionRepository {
  subscriptionReads = 0;
  getSummary = () => of(SUMMARY);
  getPlans = () => of(SAMPLE_PLANS);
  getSubscriptions() {
    this.subscriptionReads += 1;
    return of({ items: [], totalCount: 0 });
  }
}

class FakeRequestRepository {
  readonly approved: string[] = [];
  readonly rejected: { id: string; notes: string }[] = [];
  readonly queries: PlanRequestQuery[] = [];

  getRequests(query: PlanRequestQuery): Observable<PagedResult<PlanRequest>> {
    this.queries.push(query);
    return of({ items: [buildPlanRequest('41')], totalCount: 1 });
  }

  approveRequest(id: string): Observable<void> {
    this.approved.push(id);
    return of(undefined);
  }

  rejectRequest(id: string, notes: string): Observable<void> {
    this.rejected.push({ id, notes });
    return of(undefined);
  }
}

function setUp(initialTab?: 'requests') {
  const requests = new FakeRequestRepository();
  const subscriptions = new FakeSubscriptionRepository();
  TestBed.configureTestingModule({
    providers: [
      { provide: SubscriptionRepository, useValue: subscriptions },
      { provide: PlanRequestRepository, useValue: requests },
    ],
  });
  const fixture = TestBed.createComponent(SubscriptionHub);
  if (initialTab) {
    fixture.componentRef.setInput('initialTab', initialTab);
  }
  fixture.detectChanges();
  return { fixture, requests, subscriptions, host: fixture.nativeElement as HTMLElement };
}

function clickButton(host: HTMLElement, label: string): void {
  const buttons = Array.from(host.querySelectorAll('button'));
  const button =
    buttons.find((candidate) => candidate.textContent?.trim() === label) ??
    buttons.find((candidate) => candidate.textContent?.includes(label));
  button!.click();
}

describe('SubscriptionHub plan requests', () => {
  it('counts the waiting requests on the tab before it is opened', () => {
    const { host } = setUp();

    const tab = Array.from(host.querySelectorAll('[role="tab"]'))[2];
    expect(tab.textContent).toContain('1');
  });

  it('lists the waiting requests when the tab is opened', () => {
    const { fixture, host } = setUp();

    clickButton(host, 'طلبات تغيير الباقة');
    fixture.detectChanges();

    expect(host.textContent).toContain('صيدلية غنى');
  });

  it('opens on the requests tab when the route asks for it, as the bell link does', () => {
    const { host } = setUp('requests');

    expect(host.textContent).toContain('صيدلية غنى');
  });

  it('approves a request only after the admin confirms, then reads the subscribers again', async () => {
    const { fixture, host, requests, subscriptions } = setUp();
    clickButton(host, 'طلبات تغيير الباقة');
    fixture.detectChanges();
    const readsBefore = subscriptions.subscriptionReads;

    clickButton(host, 'قبول');
    fixture.detectChanges();
    expect(requests.approved).toEqual([]);

    clickButton(host, 'قبول الطلب');
    await fixture.whenStable();

    expect(requests.approved).toEqual(['41']);
    expect(subscriptions.subscriptionReads).toBeGreaterThan(readsBefore);
  });

  it('sends the reason the admin types when a request is rejected', async () => {
    const { fixture, host, requests } = setUp('requests');

    clickButton(host, 'رفض');
    fixture.detectChanges();
    const reason = host.querySelector('textarea[name="reject-reason"]') as HTMLTextAreaElement;
    reason.value = '  الدفع لم يصل  ';
    reason.dispatchEvent(new Event('input'));
    clickButton(host, 'رفض الطلب');
    await fixture.whenStable();

    expect(requests.rejected).toEqual([{ id: '41', notes: 'الدفع لم يصل' }]);
  });
});
