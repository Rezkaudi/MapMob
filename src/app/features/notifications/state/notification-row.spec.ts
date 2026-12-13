import { buildNotification } from '../testing/notification-fixture';
import { buildNotificationRow } from './notification-row';

describe('buildNotificationRow', () => {
  it('spells out the audience, the kind, the recipients and the send day', () => {
    const notification = buildNotification({ sendAt: '2026-09-10T00:30' });

    expect(buildNotificationRow(notification)).toEqual({
      notification,
      audienceLabel: 'المستخدمون',
      kindLabel: 'عام',
      recipientLabel: 'جميع المستخدمين',
      sendDay: '2026-09-10',
    });
  });

  it('names company recipients and leaves the day empty for a draft with no time', () => {
    const row = buildNotificationRow(
      buildNotification({
        audience: 'companies',
        recipientMode: 'selected',
        kind: 'private',
        status: 'sent',
        sendAt: null,
      }),
    );

    expect(row.audienceLabel).toBe('الشركات والمتاجر');
    expect(row.kindLabel).toBe('خاص');
    expect(row.recipientLabel).toBe('شركات ومتاجر محددة');
    expect(row.sendDay).toBeNull();
  });

  it('shows the day the server really sent it before the day it was planned for', () => {
    const row = buildNotificationRow(
      buildNotification({ status: 'sent', sendAt: '2026-12-10T21:07', sentAt: '2026-12-12T15:07' }),
    );
    const sentAtOnce = buildNotificationRow(
      buildNotification({ status: 'sent', sendAt: null, sentAt: '2026-12-13T10:57' }),
    );

    expect(row.sendDay).toBe('2026-12-12');
    expect(sentAtOnce.sendDay).toBe('2026-12-13');
  });
});
