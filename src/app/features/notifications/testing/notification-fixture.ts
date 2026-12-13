import { NotificationDraft } from '../models/notification-draft';
import { AppNotification } from '../models/notification';
import { NotificationDetail } from '../models/notification-detail';

export function buildNotification(overrides: Partial<AppNotification> = {}): AppNotification {
  return {
    id: 'notification-1',
    title: 'عروض جديدة بالقرب منك',
    body: 'اكتشف أحدث العروض والخصومات المتوفرة بالقرب منك.',
    audience: 'users',
    recipientMode: 'all',
    kind: 'general',
    status: 'scheduled',
    sendAt: '2026-09-10T10:00',
    sentAt: null,
    recipientCount: 1250,
    ...overrides,
  };
}

export function buildNotificationDetail(
  overrides: Partial<NotificationDetail> = {},
): NotificationDetail {
  return {
    ...buildNotification(),
    englishTitle: 'New offers near you',
    englishBody: 'Discover the latest offers and discounts near you.',
    imageUrl: null,
    governorateId: null,
    areaId: null,
    recipientIds: [],
    ...overrides,
  };
}

export function buildNotificationDraft(
  overrides: Partial<NotificationDraft> = {},
): NotificationDraft {
  return {
    title: 'عروض جديدة بانتظارك',
    englishTitle: '',
    body: 'اكتشف أحدث العروض والأماكن القريبة منك الآن.',
    englishBody: 'Discover the latest offers and places near you now.',
    audience: 'users',
    recipientMode: 'all',
    governorateId: null,
    areaId: null,
    recipientIds: [],
    sendAt: null,
    image: null,
    isImageRemoved: false,
    ...overrides,
  };
}
