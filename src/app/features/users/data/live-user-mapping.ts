import { ActivationStatus } from '../../../shared/models/activation-status';
import { AppUser } from '../models/user';
import { LiveUser } from './live-user';

const NO_GOVERNORATE_LABEL = '—';

function toUserStatus(liveStatus: string): ActivationStatus {
  return liveStatus === 'active' ? 'active' : 'suspended';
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
  };
}
