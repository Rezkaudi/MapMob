import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LIVE_PLAN_REQUEST } from '../testing/live-plan-request-fixture';
import { PlanRequestHttpRepository } from './plan-request-http.repository';

const REQUESTS_URL = 'https://api.test/admin/subscription-requests';

describe('PlanRequestHttpRepository', () => {
  let repository: PlanRequestHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PlanRequestHttpRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://api.test' },
      ],
    });
    repository = TestBed.inject(PlanRequestHttpRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('reads one page of requests with the status filter and the total', async () => {
    const page = firstValueFrom(
      repository.getRequests({ pageIndex: 1, pageSize: 5, status: 'pending' }),
    );

    const request = http.expectOne((sent) => sent.url === REQUESTS_URL);
    expect(request.request.params.get('status')).toBe('pending');
    expect(request.request.params.get('page')).toBe('2');
    expect(request.request.params.get('per_page')).toBe('5');
    request.flush({ data: { data: [LIVE_PLAN_REQUEST] }, meta: { total: 6 } });

    const result = await page;
    expect(result.totalCount).toBe(6);
    expect(result.items[0].storeName).toBe('صيدلية غنى');
  });

  it('sends no status when every request is asked for', () => {
    repository.getRequests({ pageIndex: 0, pageSize: 5 }).subscribe();

    const request = http.expectOne((sent) => sent.url === REQUESTS_URL);
    expect(request.request.params.has('status')).toBe(false);
    request.flush({ data: { data: [] }, meta: { total: 0 } });
  });

  it('approves a request on its own route', async () => {
    const done = firstValueFrom(repository.approveRequest('41'));

    const request = http.expectOne(`${REQUESTS_URL}/41/approve`);
    expect(request.request.method).toBe('POST');
    request.flush({ data: { id: '41', status: 'approved' } });

    await expect(done).resolves.toBeUndefined();
  });

  it('rejects a request on its own route, with the reason the merchant will read', async () => {
    const done = firstValueFrom(repository.rejectRequest('41', 'الدفع لم يصل'));

    const request = http.expectOne(`${REQUESTS_URL}/41/reject`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ notes: 'الدفع لم يصل' });
    request.flush({ data: { id: '41', status: 'rejected' } });

    await expect(done).resolves.toBeUndefined();
  });

  it('sends no notes when the admin gives no reason, as the API says notes is optional', () => {
    repository.rejectRequest('41', '').subscribe();

    const request = http.expectOne(`${REQUESTS_URL}/41/reject`);
    expect(request.request.body).toEqual({});
    request.flush({ data: { id: '41', status: 'rejected' } });
  });
});
