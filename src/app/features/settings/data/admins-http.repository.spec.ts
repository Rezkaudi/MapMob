import { HttpTestingController } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { SETTINGS_URL, setUpSettingsRepository } from '../testing/settings-http-testing';
import { AdminsHttpRepository } from './admins-http.repository';

const ADMIN = {
  id: '1',
  fullName: 'map mop',
  email: 'obedah@gmail.com',
  roleId: '5',
  roleName: 'super_admin',
  status: 'active',
  lastSignInAt: '2026-10-15T08:00:00+00:00',
};
const CUSTOMER = { ...ADMIN, id: '2', email: null, roleId: '1', roleName: 'customer' };
const VENDOR = { ...ADMIN, id: '3', roleId: '2', roleName: 'vendor' };

describe('AdminsHttpRepository', () => {
  let repository: AdminsHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => ({ repository, http } = setUpSettingsRepository(AdminsHttpRepository)));

  afterEach(() => http.verify());

  it('lists the dashboard team only, as the server also sends app users and store owners', async () => {
    const response = firstValueFrom(repository.getAdmins());

    http.expectOne(`${SETTINGS_URL}/admins`).flush([ADMIN, CUSTOMER, VENDOR]);

    expect(await response).toEqual([
      {
        id: '1',
        fullName: 'map mop',
        email: 'obedah@gmail.com',
        roleId: '5',
        roleName: 'super_admin',
        status: 'active',
        lastSignInOn: '2026-10-15',
      },
    ]);
  });

  it('invites an admin with the password they will sign in with', async () => {
    const invitation = {
      fullName: 'مشرف',
      email: 'admin@example.com',
      roleId: '3',
      password: 'Admin#2026x',
    };
    const response = firstValueFrom(repository.inviteAdmin(invitation));

    const request = http.expectOne(`${SETTINGS_URL}/admins`);
    expect(request.request.method).toBe('POST');
    // The server refuses the password without a matching confirmation.
    expect(request.request.body).toEqual({
      ...invitation,
      password_confirmation: 'Admin#2026x',
    });
    request.flush({ data: { ...ADMIN, id: '30', fullName: 'مشرف', lastSignInAt: null } });

    const admin = await response;
    expect([admin.id, admin.lastSignInOn]).toEqual(['30', null]);
  });

  it('changes the status of an admin', async () => {
    const response = firstValueFrom(repository.changeAdminStatus('1', 'suspended'));

    const request = http.expectOne(`${SETTINGS_URL}/admins/1/status`);
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ status: 'suspended' });
    request.flush({ data: { ...ADMIN, status: 'suspended' } });

    expect((await response).status).toBe('suspended');
  });

  it('deletes an admin', async () => {
    const response = firstValueFrom(repository.deleteAdmin('1'));

    const request = http.expectOne(`${SETTINGS_URL}/admins/1`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null);

    expect(await response).toBeUndefined();
  });
});
