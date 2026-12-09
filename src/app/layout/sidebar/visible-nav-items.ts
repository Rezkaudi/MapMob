import { AdminAccess } from '../../features/auth/models/admin-access';
import { NavItem } from './nav-item';

/** The side menu for this admin: every page until the access is known, then only the allowed ones. */
export function visibleNavItems(
  items: readonly NavItem[],
  access: AdminAccess | null,
): readonly NavItem[] {
  if (access === null || access.isFullAccess) {
    return items;
  }
  const permissions = new Set(access.permissions);
  return items.filter((item) => !item.requiredGrant || permissions.has(item.requiredGrant));
}
