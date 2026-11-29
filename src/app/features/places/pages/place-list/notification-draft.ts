import { NotificationPriority } from './notification-priority';

export interface NotificationDraft {
  readonly title: string;
  readonly priority: NotificationPriority;
  readonly message: string;
  /** Also email a copy to the store's official address. */
  readonly shouldEmailStore: boolean;
}
