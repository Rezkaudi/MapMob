import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { EMPTY, Observable, catchError, of, pipe, switchMap, tap } from 'rxjs';
import { withListTable } from '../../../shared/state/with-list-table';
import { PlanRequestRepository } from '../data/plan-request.repository';
import { PlanRequest } from '../models/plan-request';
import { PlanRequestQuery } from '../models/plan-request-query';
import { PlanRequestStatus } from '../models/plan-request-status';

export const PLAN_REQUESTS_PAGE_SIZE = 5;
const COUNT_ONLY_PAGE = { pageIndex: 0, pageSize: 1 } as const;

interface PlanRequestsState {
  /** `null` lists every request, whatever its status. */
  readonly status: PlanRequestStatus | null;
  readonly pendingCount: number;
}

const initialState: PlanRequestsState = { status: 'pending', pendingCount: 0 };

export const PlanRequestsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withListTable<PlanRequest>({ pageSize: PLAN_REQUESTS_PAGE_SIZE }),
  withMethods((store, repository = inject(PlanRequestRepository)) => {
    const currentRequestQuery = (): PlanRequestQuery => {
      const status = store.status();
      return {
        pageIndex: store.pageIndex(),
        pageSize: store.pageSize(),
        ...(status ? { status } : {}),
      };
    };

    const loadRequests = rxMethod<void>(
      pipe(
        tap(() => store.setLoading()),
        switchMap(() =>
          repository.getRequests(currentRequestQuery()).pipe(
            tap((page) => {
              if (store.showPage(page)) {
                loadRequests();
              }
            }),
            catchError((error: Error) => {
              store.setError(error.message);
              return of(null);
            }),
          ),
        ),
      ),
    );

    const loadPendingCount = rxMethod<void>(
      switchMap(() =>
        repository.getRequests({ ...COUNT_ONLY_PAGE, status: 'pending' }).pipe(
          tap((page) => patchState(store, { pendingCount: page.totalCount })),
          catchError(() => EMPTY),
        ),
      ),
    );

    const decide = (request: Observable<void>): Promise<boolean> =>
      store.saveThenRefresh(request, () => {
        loadRequests();
        loadPendingCount();
      });

    return {
      loadRequests,
      loadPendingCount,
      setStatus(status: PlanRequestStatus | null): void {
        patchState(store, { status });
        store.resetToFirstPage();
        loadRequests();
      },
      changePage(pageIndex: number): void {
        store.goToPage(pageIndex);
        loadRequests();
      },
      approveRequest(id: string): Promise<boolean> {
        return decide(repository.approveRequest(id));
      },
      rejectRequest(id: string, notes: string): Promise<boolean> {
        return decide(repository.rejectRequest(id, notes));
      },
    };
  }),
);
