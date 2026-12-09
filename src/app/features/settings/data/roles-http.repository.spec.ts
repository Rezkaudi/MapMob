import { HttpTestingController } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { RoleDraft } from '../models/role-draft';
import { setUpSettingsRepository } from '../testing/settings-http-testing';
import { RolesHttpRepository } from './roles-http.repository';

const ROLES_URL = 'https://api.test/admin/roles';
const DRAFT: RoleDraft = {
  name: 'مشرف',
  description: 'وصف',
  isActive: true,
  grants: ['places:view'],
};
const SAVED_BODY = {
  name: 'مشرف',
  description: 'وصف',
  status: 'active',
  grants: ['admin.access', 'places.view'],
};

function liveRole(id: number, name: string) {
  return {
    id,
    name,
    description: null,
    status: 'active',
    isFullAccess: false,
    grants: ['places.view'],
    users_count: 0,
  };
}

describe('RolesHttpRepository', () => {
  let repository: RolesHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => ({ repository, http } = setUpSettingsRepository(RolesHttpRepository)));

  afterEach(() => http.verify());

  it('lists the dashboard roles, leaving out the app user and store owner roles', async () => {
    const response = firstValueFrom(repository.getRoles());

    http.expectOne(ROLES_URL).flush({
      data: [liveRole(1, 'customer'), liveRole(2, 'vendor'), liveRole(3, 'admin')],
    });

    const roles = await response;
    expect(roles.map((role) => [role.id, role.name, role.grants])).toEqual([
      ['3', 'admin', ['places:view']],
    ]);
  });

  it('adds a role with its details, then reads it back with its counts', async () => {
    const response = firstValueFrom(repository.addRole(DRAFT));

    const request = http.expectOne(ROLES_URL);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(SAVED_BODY);
    request.flush({ data: { id: 7, name: 'مشرف' } });
    http.expectOne(`${ROLES_URL}/7`).flush({ data: liveRole(7, 'مشرف') });

    expect((await response).id).toBe('7');
  });

  it('saves a role with PUT inside the POST', async () => {
    const response = firstValueFrom(repository.updateRole('7', DRAFT));

    const request = http.expectOne(`${ROLES_URL}/7`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ _method: 'PUT', ...SAVED_BODY });
    request.flush({ data: { id: 7, name: 'مشرف' } });
    http.expectOne(`${ROLES_URL}/7`).flush({ data: liveRole(7, 'مشرف') });

    expect((await response).name).toBe('مشرف');
  });

  it('deletes a role', async () => {
    const response = firstValueFrom(repository.deleteRole('7'), { defaultValue: undefined });

    const request = http.expectOne(`${ROLES_URL}/7`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ data: null });

    await response;
  });
});
