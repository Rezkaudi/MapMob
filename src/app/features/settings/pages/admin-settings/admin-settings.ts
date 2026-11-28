import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ConfirmActionDialog } from '../../../../shared/ui/confirm-action-dialog/confirm-action-dialog';
import { ErrorState } from '../../../../shared/ui/error-state/error-state';
import { Toast } from '../../../../shared/ui/toast/toast';
import { DashboardAdminsStore } from '../../state/dashboard-admins.store';
import { AdminInviteDialog } from '../../ui/admin-invite-dialog/admin-invite-dialog';
import { AdminTable } from '../../ui/admin-table/admin-table';
import { SettingsAddButton } from '../../ui/settings-add-button/settings-add-button';
import { SettingsSectionHeading } from '../../ui/settings-section-heading/settings-section-heading';
import {
  ADMIN_ACTION_NOTICES,
  ADMIN_ACTION_ERROR_TITLE,
  buildAdminConfirmCopy,
} from './admin-confirm-copy';

@Component({
  selector: 'app-admin-settings',
  imports: [
    AdminInviteDialog,
    AdminTable,
    ConfirmActionDialog,
    ErrorState,
    SettingsAddButton,
    SettingsSectionHeading,
    Toast,
  ],
  templateUrl: './admin-settings.html',
  providers: [DashboardAdminsStore],
  host: { class: 'flex flex-col gap-6' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminSettings {
  protected readonly store = inject(DashboardAdminsStore);
  protected readonly actionErrorTitle = ADMIN_ACTION_ERROR_TITLE;
  protected readonly confirmCopy = computed(() => {
    const pending = this.store.pendingAction();
    return pending ? buildAdminConfirmCopy(pending.action, pending.admin) : null;
  });
  protected readonly doneNotice = computed(() => {
    const action = this.store.doneAction();
    return action ? ADMIN_ACTION_NOTICES[action] : null;
  });

  constructor() {
    this.store.loadAdmins();
  }
}
