/** One row of `/admin/settings/notifications`; it may hold kinds the panel no longer shows. */
export interface LiveNotificationAlert {
  readonly kind: string;
  readonly isEnabled: boolean;
}
