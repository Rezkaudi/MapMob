import { NavItem } from './nav-item';
import { visibleNavItems } from './visible-nav-items';

const HOME: NavItem = {
  label: 'الرئيسية',
  route: '/admin/dashboard',
  icon: 'home',
  requiredGrant: 'home.view',
};
const PLACES: NavItem = {
  label: 'الأماكن',
  route: '/admin/places',
  icon: 'places',
  requiredGrant: 'places.view',
};
const SETTINGS: NavItem = { label: 'الإعدادات', route: '/admin/settings', icon: 'settings' };
const ITEMS = [HOME, PLACES, SETTINGS];

describe('visibleNavItems', () => {
  it('shows every item while the access is not known', () => {
    expect(visibleNavItems(ITEMS, null)).toEqual(ITEMS);
  });

  it('shows every item to a full-access admin', () => {
    expect(visibleNavItems(ITEMS, { isFullAccess: true, permissions: [] })).toEqual(ITEMS);
  });

  it('keeps only the items the role may open, and the ones that need no permission', () => {
    expect(visibleNavItems(ITEMS, { isFullAccess: false, permissions: ['places.view'] })).toEqual([
      PLACES,
      SETTINGS,
    ]);
  });
});
