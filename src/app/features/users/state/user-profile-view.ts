import { getNameInitials } from '../../../shared/formatting/name-initials';
import { formatArabicRelativeTime } from '../../../shared/formatting/arabic-relative-time';
import { AppUser } from '../models/user';
import { USER_ACCOUNT_TYPE_LABEL } from '../models/user-account-type';
import { UserDeleter } from '../models/user-deleter';
import { UserDeletion } from '../models/user-deletion';
import { USER_STATUS_LABEL } from '../models/user-status-label';

/** Seen within this long counts as online, so the pill reads "نشط الآن". */
const ONLINE_WINDOW_MS = 15 * 60_000;
const MISSING_DETAIL_LABEL = 'غير متوفر';
const ONLINE_LABEL = 'نشط الآن';
const UNKNOWN_DELETER_LABEL = 'غير معروف';
const SELF_DELETER_LABEL = 'المستخدم نفسه';
const ADMIN_DELETER_PREFIX = 'مشرف';

export interface PresencePill {
  readonly label: string;
  readonly toneClass: string;
  readonly hasDot: boolean;
}

export interface DeletionView {
  readonly deletedByLabel: string;
  readonly deletedAt: string;
}

export interface UserProfileView {
  readonly initials: string;
  readonly accountTypeLabel: string;
  readonly presence: PresencePill;
  readonly emailLabel: string;
  readonly phoneLabel: string;
  readonly lastActiveLabel: string;
  readonly deletion: DeletionView | null;
}

function buildPresence(user: AppUser, now: Date): PresencePill {
  if (user.status === 'deleted') {
    return { label: USER_STATUS_LABEL.deleted, toneClass: 'bg-text-secondary', hasDot: false };
  }
  if (user.status === 'suspended') {
    return { label: USER_STATUS_LABEL.suspended, toneClass: 'bg-closed', hasDot: false };
  }
  const isOnline = now.getTime() - new Date(user.lastActiveAt).getTime() <= ONLINE_WINDOW_MS;
  return isOnline
    ? { label: ONLINE_LABEL, toneClass: 'bg-status-success', hasDot: true }
    : { label: USER_STATUS_LABEL.active, toneClass: 'bg-status-success', hasDot: false };
}

function describeDeleter(deleter: UserDeleter | null): string {
  if (!deleter) {
    return UNKNOWN_DELETER_LABEL;
  }
  return deleter.kind === 'admin' ? `${ADMIN_DELETER_PREFIX} (${deleter.name})` : SELF_DELETER_LABEL;
}

function buildDeletion(deletion: UserDeletion | null): DeletionView | null {
  if (!deletion) {
    return null;
  }
  return { deletedByLabel: describeDeleter(deletion.deletedBy), deletedAt: deletion.deletedAt };
}

export function buildUserProfileView(user: AppUser, now: Date): UserProfileView {
  return {
    initials: getNameInitials(user.name),
    accountTypeLabel: USER_ACCOUNT_TYPE_LABEL[user.accountType],
    presence: buildPresence(user, now),
    emailLabel: user.email ?? MISSING_DETAIL_LABEL,
    phoneLabel: user.phone ?? MISSING_DETAIL_LABEL,
    lastActiveLabel: formatArabicRelativeTime(user.lastActiveAt, now),
    deletion: buildDeletion(user.deletion),
  };
}
