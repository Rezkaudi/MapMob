import { AppUser } from '../models/user';
import { UserDeleter } from '../models/user-deleter';
import { UserDeletion } from '../models/user-deletion';
import { UserStatus } from '../models/user-status';
import { LiveUser } from './live-user';
import { LiveUserDeleter } from './live-user-deleter';

const NO_GOVERNORATE_LABEL = '—';
const ADMIN_DELETER_TYPE = 'admin';

function toUserStatus(liveStatus: string): UserStatus {
  if (liveStatus === 'active' || liveStatus === 'deleted') {
    return liveStatus;
  }
  return 'suspended';
}

function toUserDeleter(deleter: LiveUserDeleter | null | undefined): UserDeleter | null {
  if (!deleter) {
    return null;
  }
  return { kind: deleter.type === ADMIN_DELETER_TYPE ? 'admin' : 'user', name: deleter.name };
}

function toUserDeletion(user: LiveUser): UserDeletion | null {
  if (user.status !== 'deleted' || !user.deletedAt) {
    return null;
  }
  return { deletedAt: user.deletedAt, deletedBy: toUserDeleter(user.deletedBy) };
}

export function toAppUser(user: LiveUser): AppUser {
  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    phone: user.phone,
    accountType: user.email_verified_at === null ? 'visitor' : 'registered',
    governorateName: user['SELECTED LOCATION'] ?? NO_GOVERNORATE_LABEL,
    registeredAt: user.created_at,
    // The server does not record visits yet, so the sign-up moment stands in.
    lastActiveAt: user.lastActiveAt ?? user.created_at,
    status: toUserStatus(user.status),
    deletion: toUserDeletion(user),
  };
}
