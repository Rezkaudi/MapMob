import { AdminRole } from '../models/admin-role';
import { AdminRoleIcon } from '../models/admin-role-icon';
import { PermissionGrant } from '../models/permission-grant';
import { RoleDraft } from '../models/role-draft';
import { allPermissionGrants } from '../state/permission-modules';
import { LiveRole } from './live-role';
import { LiveRoleBody } from './live-role-body';

const ACTIVE_STATUS = 'active';
const INACTIVE_STATUS = 'inactive';
const ROLE_ICON: AdminRoleIcon = 'shield';
const PANEL_SEPARATOR = ':';
const SERVER_SEPARATOR = '.';
// The server keeps one name per role, so there is no second name to show beside it.
const NO_ENGLISH_NAME = '';
// The server needs this one on every role before its admins can open their own account.
const ADMIN_ACCESS_GRANT = 'admin.access';

function toLiveGrant(grant: PermissionGrant): string {
  return grant.replace(PANEL_SEPARATOR, SERVER_SEPARATOR);
}

// The server also keeps permissions the panel has no box for, such as ads.
function toPermissionGrants(liveGrants: readonly string[]): readonly PermissionGrant[] {
  const savedGrants = new Set(liveGrants);
  return allPermissionGrants().filter((grant) => savedGrants.has(toLiveGrant(grant)));
}

export function toAdminRole(live: LiveRole): AdminRole {
  return {
    id: String(live.id),
    name: live.name,
    englishName: NO_ENGLISH_NAME,
    description: live.description ?? '',
    icon: ROLE_ICON,
    isFullAccess: live.isFullAccess,
    isActive: live.status === ACTIVE_STATUS,
    grants: toPermissionGrants(live.grants),
    adminCount: live.users_count,
  };
}

export function toLiveRoleBody(draft: RoleDraft): LiveRoleBody {
  return {
    name: draft.name,
    description: draft.description || null,
    status: draft.isActive ? ACTIVE_STATUS : INACTIVE_STATUS,
    grants: [ADMIN_ACCESS_GRANT, ...draft.grants.map(toLiveGrant)],
  };
}
