import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { PagedResult } from '../../../core/models/paged-result';
import { PlanRequestRepository } from '../data/plan-request.repository';
import { PlanRequest } from '../models/plan-request';
import { PlanRequestQuery } from '../models/plan-request-query';
import { buildPlanRequest } from '../testing/plan-request-samples';
import { PlanRequestsStore } from './plan-requests.store';

class FakeRequestRepository {
  readonly queries: PlanRequestQuery[] = [];
  readonly approved: string[] = [];
  readonly rejected: string[] = [];
  readonly rejectNotes: string[] = [];
  items: readonly PlanRequest[] = [buildPlanRequest('41'), buildPlanRequest('42')];
  pendingTotal = 2;
  decideError: string | null = null;

  getRequests(query: PlanRequestQuery): Observable<PagedResult<PlanRequest>> {
    this.queries.push(query);
    const totalCount = query.status === 'pending' ? this.pendingTotal : this.items.length;
    return of({ items: this.items, totalCount });
  }

  approveRequest(id: string): Observable<void> {
    return this.decide(this.approved, id);
  }

  rejectRequest(id: string, notes: string): Observable<void> {
    this.rejectNotes.push(notes);
    return this.decide(this.rejected, id);
  }

  private decide(list: string[], id: string): Observable<void> {
    if (this.decideError) {
      return throwError(() => new Error(this.decideError!));
    }
    list.push(id);
    this.pendingTotal -= 1;
    return of(undefined);
  }
}

function setUp() {
  const repository = new FakeRequestRepository();
  TestBed.configureTestingModule({
    providers: [{ provide: PlanRequestRepository, useValue: repository }],
  });
  return { repository, store: TestBed.inject(PlanRequestsStore) };
}

describe('PlanRequestsStore', () => {
  it('shows the requests waiting for review first, one page at a time', () => {
    const { repository, store } = setUp();

    store.loadRequests();

    expect(repository.queries.at(-1)).toEqual({ pageIndex: 0, pageSize: 5, status: 'pending' });
    expect(store.entries().map((request) => request.id)).toEqual(['41', '42']);
  });

  it('asks the server for every request when the all chip is picked', () => {
    const { repository, store } = setUp();

    store.setStatus(null);

    expect(repository.queries.at(-1)?.status).toBeUndefined();
    expect(store.status()).toBeNull();
  });

  it('counts the waiting requests for the tab badge', () => {
    const { store } = setUp();

    store.loadPendingCount();

    expect(store.pendingCount()).toBe(2);
  });

  it('approves a request, then reads the rows and the waiting count again', async () => {
    const { repository, store } = setUp();

    const isDone = await store.approveRequest('41');

    expect(isDone).toBe(true);
    expect(repository.approved).toEqual(['41']);
    expect(store.pendingCount()).toBe(1);
    expect(repository.queries.length).toBeGreaterThanOrEqual(2);
  });

  it('rejects a request the same way', async () => {
    const { repository, store } = setUp();

    expect(await store.rejectRequest('42', 'الدفع لم يصل')).toBe(true);
    expect(repository.rejected).toEqual(['42']);
    expect(repository.rejectNotes).toEqual(['الدفع لم يصل']);
  });

  it('keeps the server message when a decision fails', async () => {
    const { repository, store } = setUp();
    repository.decideError = 'الطلب ليس قيد المراجعة';

    expect(await store.approveRequest('41')).toBe(false);
    expect(store.saveError()).toBe('الطلب ليس قيد المراجعة');
  });
});
