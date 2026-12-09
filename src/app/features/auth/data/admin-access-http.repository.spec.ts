import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { AdminAccessHttpRepository } from './admin-access-http.repository';

const BASE_URL = 'https://api.test';

describe('AdminAccessHttpRepository', () => {
  let repository: AdminAccessHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AdminAccessHttpRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: BASE_URL },
      ],
    });
    repository = TestBed.inject(AdminAccessHttpRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('reads what the signed-in admin may open from the current admin route', async () => {
    const response = firstValueFrom(repository.getAdminAccess());

    http.expectOne({ method: 'GET', url: `${BASE_URL}/admin/auth/me` }).flush({
      data: {
        id: '214',
        name: 'مشرف',
        role: { id: '34', name: 'اختبار', isFullAccess: false },
        permissions: ['admin.access', 'places.view'],
      },
    });

    expect(await response).toEqual({
      isFullAccess: false,
      permissions: ['admin.access', 'places.view'],
    });
  });

  it('reads a missing permission list as none', async () => {
    const response = firstValueFrom(repository.getAdminAccess());

    http
      .expectOne(`${BASE_URL}/admin/auth/me`)
      .flush({ data: { role: { isFullAccess: true }, permissions: null } });

    expect(await response).toEqual({ isFullAccess: true, permissions: [] });
  });
});
