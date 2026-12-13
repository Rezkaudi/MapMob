import { InboxCategory } from '../models/inbox-category';
import { InboxNotification } from '../models/inbox-notification';
import { LiveInboxNotification } from './live-inbox-notification';

const CATEGORY_BY_WORD: readonly (readonly [string, InboxCategory])[] = [
  ['complaint', 'complaints'],
  ['report', 'complaints'],
  ['subscription', 'subscriptions'],
  ['offer', 'offers'],
];

const PLAN_REQUEST_TYPE = 'subscription_request';

function toCategory(type: string): InboxCategory {
  const kind = type.toLowerCase();
  return CATEGORY_BY_WORD.find(([word]) => kind.includes(word))?.[1] ?? 'system';
}

export function toInboxNotification(row: LiveInboxNotification): InboxNotification {
  const data = row.data ?? {};
  const type = row.type ?? data.type ?? '';
  return {
    id: String(row.id),
    category: toCategory(type),
    title: row.title ?? data.title ?? '',
    body: row.body ?? row.message ?? data.body ?? data.message ?? '',
    receivedAt: row.created_at,
    isRead: row.is_read ?? Boolean(row.read_at),
    isPlanRequest: type === PLAN_REQUEST_TYPE,
  };
}
