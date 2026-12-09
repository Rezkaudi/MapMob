import { LiveRole } from './live-role';
import { toAdminRole, toLiveRoleBody } from './live-role-mapping';

const LIVE_ROLE: LiveRole = {
  id: 7,
  name: 'مشرف المحتوى',
  description: null,
  status: 'inactive',
  isFullAccess: false,
  grants: ['places.view', 'places.edit', 'ads.view', 'places:delete'],
  users_count: 2,
};

describe('toAdminRole', () => {
  it('reads a server role, its permissions written with a dot, and its admin count, with no English name', () => {
    expect(toAdminRole(LIVE_ROLE)).toEqual({
      id: '7',
      name: 'مشرف المحتوى',
      englishName: '',
      description: '',
      icon: 'shield',
      isFullAccess: false,
      isActive: false,
      grants: ['places:view', 'places:edit'],
      adminCount: 2,
    });
  });

  it('reads an active role with a description', () => {
    const role = toAdminRole({ ...LIVE_ROLE, status: 'active', description: 'يدير المحتوى' });

    expect([role.isActive, role.description]).toEqual([true, 'يدير المحتوى']);
  });
});

describe('toLiveRoleBody', () => {
  it('sends the name, the description, the status and the permissions with a dot, plus admin access', () => {
    expect(
      toLiveRoleBody({
        name: 'مشرف',
        description: 'وصف',
        isActive: false,
        grants: ['places:view', 'offers:edit'],
      }),
    ).toEqual({
      name: 'مشرف',
      description: 'وصف',
      status: 'inactive',
      grants: ['admin.access', 'places.view', 'offers.edit'],
    });
  });

  it('keeps admin access on a role with no boxes ticked, so its admins can open their own account', () => {
    const body = toLiveRoleBody({ name: 'مشرف', description: '', isActive: true, grants: [] });

    expect(body.grants).toEqual(['admin.access']);
  });

  it('sends an empty description as null', () => {
    const body = toLiveRoleBody({ name: 'مشرف', description: '', isActive: true, grants: [] });

    expect([body.description, body.status]).toEqual([null, 'active']);
  });
});
