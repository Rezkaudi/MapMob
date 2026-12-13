import { NotificationDraft } from '../models/notification-draft';
import { LiveNotification } from './live-notification';
import {
  toAppNotification,
  toLiveNotificationForm,
  toLiveNotificationId,
  toNotificationDetail,
} from './live-notification-mapping';

const LIVE: LiveNotification = {
  id: 'n5',
  title: 'تحديث جديد',
  body: 'نسخة جديدة',
  audience: 'users',
  recipientMode: 'selected',
  kind: null,
  status: 'scheduled',
  sendAt: '2030-01-01T10:00:00+00:00',
  sentAt: null,
  recipientCount: null,
  imageUrl: null,
  governorateId: null,
  areaId: null,
  recipientIds: ['1', '5'],
};

const DRAFT: NotificationDraft = {
  title: 'تحديث جديد',
  englishTitle: '',
  body: 'نسخة جديدة',
  englishBody: 'A new version',
  audience: 'users',
  recipientMode: 'selected',
  governorateId: null,
  areaId: null,
  recipientIds: ['1', '5'],
  sendAt: null,
  image: null,
  isImageRemoved: false,
};

describe('live notification mapping', () => {
  it('keeps the minutes of the saved time and works out what the server leaves out', () => {
    expect(toAppNotification(LIVE)).toEqual({
      id: 'n5',
      title: 'تحديث جديد',
      body: 'نسخة جديدة',
      audience: 'users',
      recipientMode: 'selected',
      kind: 'private',
      status: 'scheduled',
      sendAt: '2030-01-01T10:00',
      sentAt: null,
      recipientCount: 2,
    });
  });

  it('keeps the minutes of the time the server really sent it', () => {
    const sent = toAppNotification({
      ...LIVE,
      status: 'sent',
      sendAt: null,
      sentAt: '2026-12-13T10:57:31+03:00',
    });

    expect(sent.sentAt).toBe('2026-12-13T10:57');
  });

  it('calls a notification to everyone general', () => {
    expect(toAppNotification({ ...LIVE, recipientMode: 'all', recipientCount: 40 }).kind).toBe(
      'general',
    );
  });

  it('keeps the place and the picked people for the edit form', () => {
    const detail = toNotificationDetail({ ...LIVE, governorateId: '1', areaId: '7' });

    expect([detail.governorateId, detail.areaId, detail.recipientIds]).toEqual([
      '1',
      '7',
      ['1', '5'],
    ]);
  });

  it('keeps a number id as text, so the routes can be built from it', () => {
    const notification = toAppNotification({ ...LIVE, id: 68 });

    expect(notification.id).toBe('68');
    expect(toLiveNotificationId(notification.id)).toBe('68');
  });

  it('turns the id the server shows into the number its routes take', () => {
    expect(toLiveNotificationId('n12')).toBe('12');
  });

  it('sends both languages, the people picked and send-now as publish', () => {
    const form = toLiveNotificationForm(DRAFT, 'create');

    expect([form.get('title[ar]'), form.get('title[en]')]).toEqual(['تحديث جديد', 'تحديث جديد']);
    expect([form.get('body[ar]'), form.get('body[en]')]).toEqual(['نسخة جديدة', 'A new version']);
    expect([form.get('recipientIds[0]'), form.get('recipientIds[1]')]).toEqual(['1', '5']);
    expect(form.get('intent')).toBe('publish');
    expect(form.get('isImageRemoved')).toBe('0');
    expect(form.has('sendAt')).toBe(false);
  });

  it('sends the English title the admin typed, and leaves an empty one out of an update', () => {
    const typed = toLiveNotificationForm({ ...DRAFT, englishTitle: 'New update' }, 'create');
    const update = toLiveNotificationForm(DRAFT, 'update');

    expect(typed.get('title[en]')).toBe('New update');
    expect(update.has('title[en]')).toBe(false);
    expect(update.get('body[en]')).toBe('A new version');
  });

  it('reads the English title and body when the server sends them in both languages', () => {
    const detail = toNotificationDetail({
      ...LIVE,
      translations: { title: { ar: 'تحديث', en: 'Update' }, body: { ar: 'نص', en: 'Text' } },
    });

    expect([detail.englishTitle, detail.englishBody]).toEqual(['Update', 'Text']);
  });

  it('asks the server to schedule a send with a time', () => {
    const form = toLiveNotificationForm({ ...DRAFT, sendAt: '2030-01-01T10:00' }, 'create');

    expect(form.get('intent')).toBe('schedule');
    expect(form.get('sendAt')).toBe('2030-01-01T10:00');
  });

  it('sends the place only when the people are picked by place', () => {
    const form = toLiveNotificationForm(
      { ...DRAFT, recipientMode: 'location', recipientIds: [], governorateId: '1', areaId: null },
      'create',
    );

    expect(form.get('governorateId')).toBe('1');
    expect(form.has('areaId')).toBe(false);
    expect(form.has('recipientIds[0]')).toBe(false);
  });
});
