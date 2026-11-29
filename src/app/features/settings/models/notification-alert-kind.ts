export const NOTIFICATION_ALERT_KINDS = [
  'new-complaint',
  'review-reported',
  'subscription-expiring',
  'new-payment',
] as const;

export type NotificationAlertKind = (typeof NOTIFICATION_ALERT_KINDS)[number];

export function isNotificationAlertKind(kind: string): kind is NotificationAlertKind {
  return (NOTIFICATION_ALERT_KINDS as readonly string[]).includes(kind);
}
