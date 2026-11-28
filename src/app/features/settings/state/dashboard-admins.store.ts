import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, forkJoin, of, pipe, switchMap, tap } from 'rxjs';
import {
  ConfirmAction,
  statusAfter,
  statusChangeActionFor,
} from '../../../shared/models/confirm-action';
import { withRequestStatus } from '../../../shared/state/with-request-status';
import { withSaveStatus } from '../../../shared/state/with-save-status';
import { AdminsRepository } from '../data/admins.repository';
import { RolesRepository } from '../data/roles.repository';
import { AdminInvitation } from '../models/admin-invitation';
import { AdminPendingAction } from '../models/admin-pending-action';
import { AdminRole } from '../models/admin-role';
import { DashboardAdmin } from '../models/dashboard-admin';

interface DashboardAdminsState {
  readonly admins: readonly DashboardAdmin[];
  readonly roles: readonly AdminRole[];
  readonly isInviteDialogOpen: boolean;
  readonly hasInvited: boolean;
  readonly pendingAction: AdminPendingAction | null;
  readonly doneAction: ConfirmAction | null;
  readonly actionError: string | null;
}

const initialState: DashboardAdminsState = {
  admins: [],
  roles: [],
  isInviteDialogOpen: false,
  hasInvited: false,
  pendingAction: null,
  doneAction: null,
  actionError: null,
};

export const DashboardAdminsStore = signalStore(
  withState(initialState),
  withRequestStatus(),
  withSaveStatus(),
  withComputed(({ roles }) => {
    const assignableRoles = computed(() => roles().filter((role) => role.isActive));
    return {
      assignableRoles,
      suggestedRoleId: computed(() => {
        const candidates = assignableRoles();
        return (candidates.find((role) => !role.isFullAccess) ?? candidates[0])?.id ?? null;
      }),
    };
  }),
  withMethods(
    (
      store,
      adminsRepository = inject(AdminsRepository),
      rolesRepository = inject(RolesRepository),
    ) => {
      const saveAction = ({ admin, action }: AdminPendingAction) => {
        if (action === 'delete') {
          return adminsRepository.deleteAdmin(admin.id).pipe(
            tap(() =>
              patchState(store, {
                admins: store.admins().filter((candidate) => candidate.id !== admin.id),
              }),
            ),
          );
        }
        return adminsRepository.changeAdminStatus(admin.id, statusAfter(action)).pipe(
          tap((changed) =>
            patchState(store, {
              admins: store
                .admins()
                .map((candidate) => (candidate.id === changed.id ? changed : candidate)),
            }),
          ),
        );
      };
      const ask = (pendingAction: AdminPendingAction) =>
        patchState(store, {
          pendingAction,
          doneAction: null,
          actionError: null,
          hasInvited: false,
        });

      return {
        loadAdmins: rxMethod<void>(
          pipe(
            tap(() => store.setLoading()),
            switchMap(() =>
              forkJoin({
                admins: adminsRepository.getAdmins(),
                roles: rolesRepository.getRoles(),
              }).pipe(
                tap(({ admins, roles }) => {
                  patchState(store, { admins, roles });
                  store.setLoaded();
                }),
                catchError((error: Error) => {
                  store.setError(error.message);
                  return of(null);
                }),
              ),
            ),
          ),
        ),
        openInviteDialog(): void {
          patchState(store, { isInviteDialogOpen: true, hasInvited: false });
        },
        closeInviteDialog(): void {
          patchState(store, { isInviteDialogOpen: false });
          store.clearSaveError();
        },
        dismissInvitedNotice(): void {
          patchState(store, { hasInvited: false });
        },
        async inviteAdmin(invitation: AdminInvitation): Promise<boolean> {
          const request = adminsRepository
            .inviteAdmin(invitation)
            .pipe(tap((admin) => patchState(store, { admins: [...store.admins(), admin] })));
          const isInvited = await store.runSave(request);
          if (isInvited) {
            patchState(store, { isInviteDialogOpen: false, hasInvited: true });
          }
          return isInvited;
        },
        askToChangeStatus(admin: DashboardAdmin): void {
          ask({ admin, action: statusChangeActionFor(admin.status) });
        },
        askToDelete(admin: DashboardAdmin): void {
          ask({ admin, action: 'delete' });
        },
        cancelAction(): void {
          patchState(store, { pendingAction: null });
        },
        dismissActionNotice(): void {
          patchState(store, { doneAction: null, actionError: null });
        },
        /** A refused action closes the confirmation, so its reason floats up as a toast instead. */
        async confirmAction(): Promise<boolean> {
          const pending = store.pendingAction();
          if (!pending) {
            return false;
          }
          const isSaved = await store.runSave(saveAction(pending));
          patchState(store, {
            pendingAction: null,
            doneAction: isSaved ? pending.action : null,
            actionError: isSaved ? null : store.saveError(),
          });
          store.clearSaveError();
          return isSaved;
        },
      };
    },
  ),
);
