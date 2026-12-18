import { buildUser } from '../testing/user-fixture';
import { buildUserProfileView } from './user-profile-view';

const NOW = new Date('2026-09-15T12:00:00.000Z');

describe('buildUserProfileView', () => {
  it('describes a user who was active minutes ago as "نشط الآن"', () => {
    const view = buildUserProfileView(
      buildUser({ name: 'أحمد جمال', lastActiveAt: '2026-09-15T11:50:00.000Z' }),
      NOW,
    );

    expect(view.initials).toBe('أ ج');
    expect(view.accountTypeLabel).toBe('مسجل');
    expect(view.presence).toEqual({
      label: 'نشط الآن',
      toneClass: 'bg-status-success',
      hasDot: true,
    });
    expect(view.lastActiveLabel).toBe('منذ 10 دقائق');
    expect(view.emailLabel).toBe('ahmad@email.com');
    expect(view.phoneLabel).toBe('+966 50 123 4567');
  });

  it('drops "الآن" for an active user who has been away a while', () => {
    const view = buildUserProfileView(buildUser({ lastActiveAt: '2026-09-15T09:00:00.000Z' }), NOW);

    expect(view.presence).toEqual({ label: 'نشط', toneClass: 'bg-status-success', hasDot: false });
  });

  it('shows a suspended user in red, and says when contact details are missing', () => {
    const view = buildUserProfileView(
      buildUser({ status: 'suspended', email: null, phone: null, accountType: 'visitor' }),
      NOW,
    );

    expect(view.presence).toEqual({ label: 'موقوف', toneClass: 'bg-closed', hasDot: false });
    expect(view.accountTypeLabel).toBe('زائر');
    expect(view.emailLabel).toBe('غير متوفر');
    expect(view.phoneLabel).toBe('غير متوفر');
  });

  it('has no delete details for an account that is not deleted', () => {
    expect(buildUserProfileView(buildUser(), NOW).deletion).toBeNull();
  });

  it('shows a deleted account in grey and names the admin who deleted it', () => {
    const view = buildUserProfileView(
      buildUser({
        status: 'deleted',
        deletion: {
          deletedAt: '2026-09-14T08:00:00.000Z',
          deletedBy: { kind: 'admin', name: 'map mop' },
        },
      }),
      NOW,
    );

    expect(view.presence).toEqual({ label: 'محذوف', toneClass: 'bg-text-secondary', hasDot: false });
    expect(view.deletion).toEqual({
      deletedByLabel: 'مشرف (map mop)',
      deletedAt: '2026-09-14T08:00:00.000Z',
    });
  });

  it('says the user deleted the account when they did it', () => {
    const view = buildUserProfileView(
      buildUser({
        status: 'deleted',
        deletion: { deletedAt: NOW.toISOString(), deletedBy: { kind: 'user', name: 'أحمد' } },
      }),
      NOW,
    );

    expect(view.deletion?.deletedByLabel).toBe('المستخدم نفسه');
  });

  it('says it is not known who deleted the account when the server does not say', () => {
    const view = buildUserProfileView(
      buildUser({ status: 'deleted', deletion: { deletedAt: NOW.toISOString(), deletedBy: null } }),
      NOW,
    );

    expect(view.deletion?.deletedByLabel).toBe('غير معروف');
  });
});
