import { inject } from '@angular/core';
import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, of, pipe, switchMap, tap } from 'rxjs';
import { AdminAccessRepository } from '../data/admin-access.repository';
import { AdminAccess } from '../models/admin-access';

interface AdminAccessState {
  /** Null until the server answers, and after a refusal, so nothing is hidden by mistake. */
  readonly access: AdminAccess | null;
}

export const AdminAccessStore = signalStore(
  { providedIn: 'root' },
  withState<AdminAccessState>({ access: null }),
  withMethods((store, repository = inject(AdminAccessRepository)) => ({
    loadAccess: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { access: null })),
        switchMap(() =>
          repository.getAdminAccess().pipe(
            tap((access) => patchState(store, { access })),
            catchError(() => of(null)),
          ),
        ),
      ),
    ),
  })),
);
