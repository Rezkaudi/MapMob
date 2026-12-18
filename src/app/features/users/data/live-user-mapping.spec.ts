import { LiveUser } from './live-user';
import { toAppUser } from './live-user-mapping';

const LIVE_USER: LiveUser = {
  id: 11,
  name: 'mohamad',
  email: 'm@example.com',
  phone: '963956336101',
  status: 'active',
  'SELECTED LOCATION': 'محافظة دمشق',
  lastActiveAt: '2026-10-12T08:00:00.000000Z',
  email_verified_at: '2026-09-29T18:54:00.000000Z',
  created_at: '2026-09-29T18:53:05.000000Z',
};

describe('toAppUser', () => {
  it('turns a server user into a table row', () => {
    expect(toAppUser(LIVE_USER)).toEqual({
      id: '11',
      name: 'mohamad',
      email: 'm@example.com',
      phone: '963956336101',
      accountType: 'registered',
      governorateName: 'محافظة دمشق',
      registeredAt: '2026-09-29T18:53:05.000000Z',
      lastActiveAt: '2026-10-12T08:00:00.000000Z',
      status: 'active',
      deletion: null,
    });
  });

  it('calls an account that never confirmed its sign-up a visitor, as the server filter does', () => {
    expect(toAppUser({ ...LIVE_USER, email_verified_at: null }).accountType).toBe('visitor');
  });

  it('keeps the account registered when a reply leaves the sign-up field out', () => {
    const { email_verified_at: _, ...withoutField } = LIVE_USER;

    expect(toAppUser(withoutField).accountType).toBe('registered');
  });

  it('reads a deleted account as deleted, with when and who deleted it', () => {
    const user = toAppUser({
      ...LIVE_USER,
      status: 'deleted',
      deletedAt: '2026-12-17T18:06:25.000000Z',
      deletedBy: { type: 'admin', id: 1, name: 'map mop' },
    });

    expect(user.status).toBe('deleted');
    expect(user.deletion).toEqual({
      deletedAt: '2026-12-17T18:06:25.000000Z',
      deletedBy: { kind: 'admin', name: 'map mop' },
    });
  });

  it('marks an account the user deleted with the user as the one who deleted it', () => {
    const user = toAppUser({
      ...LIVE_USER,
      status: 'deleted',
      deletedAt: '2026-12-17T18:06:38.000000Z',
      deletedBy: { type: 'user', id: 11, name: 'mohamad' },
    });

    expect(user.deletion?.deletedBy).toEqual({ kind: 'user', name: 'mohamad' });
  });

  it('keeps the delete date when the server does not say who deleted the account', () => {
    const user = toAppUser({
      ...LIVE_USER,
      status: 'deleted',
      deletedAt: '2026-12-17T10:15:54.000000Z',
      deletedBy: null,
    });

    expect(user.deletion).toEqual({ deletedAt: '2026-12-17T10:15:54.000000Z', deletedBy: null });
  });

  it('reads every status but active and deleted as suspended', () => {
    expect(toAppUser({ ...LIVE_USER, status: 'suspended' }).status).toBe('suspended');
    expect(toAppUser({ ...LIVE_USER, status: 'banned' }).status).toBe('suspended');
  });

  it('falls back to the sign-up day when the server has no last visit', () => {
    const user = toAppUser({ ...LIVE_USER, lastActiveAt: null });

    expect(user.lastActiveAt).toBe('2026-09-29T18:53:05.000000Z');
  });

  it('shows a dash when the user picked no location', () => {
    expect(toAppUser({ ...LIVE_USER, 'SELECTED LOCATION': null }).governorateName).toBe('—');
    expect(toAppUser({ ...LIVE_USER, 'SELECTED LOCATION': undefined }).governorateName).toBe('—');
  });
});
