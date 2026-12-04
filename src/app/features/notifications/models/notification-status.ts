/** `processing`: the server took a send-now notification and has not marked it sent yet. */
export type NotificationStatus = 'sent' | 'scheduled' | 'processing';

export const NOTIFICATION_STATUS_LABELS: Record<NotificationStatus, string> = {
  sent: 'مُرسل',
  scheduled: 'مجدول',
  processing: 'قيد الإرسال',
};
