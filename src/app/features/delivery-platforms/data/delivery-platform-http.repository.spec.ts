import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveDeliveryPlatform } from '../../../shared/data/live-delivery-platform';
import { buildLiveDeliveryPlatform } from '../../../shared/testing/live-delivery-platform-fixture';
import { buildLiveStoreDeliveryLink } from '../../../shared/testing/live-store-delivery-link-fixture';
import { buildDeliveryPlatformDraft } from '../testing/delivery-platform-fixture';
import { DeliveryPlatformHttpRepository } from './delivery-platform-http.repository';

const PLATFORMS_URL = 'https://api.test/admin/deliveryplatforms';
const STORES_URL = 'https://api.test/admin/stores';
const CATEGORIES_URL = 'https://api.test/admin/categories';

function livePage(rows: readonly unknown[], currentPage = 1, lastPage = 1) {
  return {
    data: rows,
    meta: { current_page: currentPage, last_page: lastPage, total: rows.length },
  };
}

describe('DeliveryPlatformHttpRepository', () => {
  let repository: DeliveryPlatformHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DeliveryPlatformHttpRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://api.test' },
      ],
    });
    repository = TestBed.inject(DeliveryPlatformHttpRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function answerPlatform(id: string, platform: LiveDeliveryPlatform): void {
    const request = http.expectOne(`${PLATFORMS_URL}/${id}`);
    expect(request.request.method).toBe('GET');
    request.flush({ data: platform });
  }

  it('asks the server for one searched page and shows it as it comes', async () => {
    const response = firstValueFrom(
      repository.getPlatforms({ pageIndex: 1, pageSize: 4, search: 'tal', sort: 'name' }),
    );

    const request = http.expectOne((candidate) => candidate.url === PLATFORMS_URL);
    const params = request.request.params;
    expect(params.keys().map((key) => [key, params.get(key)])).toEqual([
      ['search', 'tal'],
      ['sort_by', 'name_asc'],
      ['page', '2'],
      ['per_page', '4'],
    ]);
    request.flush({
      data: [buildLiveDeliveryPlatform({ id: 1, name: 'tawseel' })],
      meta: { current_page: 2, last_page: 3, total: 9 },
    });

    const page = await response;
    expect(page.totalCount).toBe(9);
    expect(page.items.map((platform) => platform.id)).toEqual(['1']);
  });

  it('reads the active and total counts', async () => {
    const response = firstValueFrom(repository.getSummary());

    http.expectOne(`${PLATFORMS_URL}/summary`).flush({
      status: true,
      data: { total: 4, active: 3, inactive: 1 },
    });

    const summary = await response;
    expect([summary.activeCount, summary.platformCount]).toEqual([3, 4]);
  });

  it('lists the places of the delivery category, without companies already used', async () => {
    const response = firstValueFrom(repository.getDeliveryCompanies());

    http
      .expectOne((request) => request.url === CATEGORIES_URL)
      .flush(
        livePage([
          { id: 3, name: 'restaurants', translations: { name: { ar: 'مطاعم' } } },
          { id: 7, name: 'delivery', translations: { name: { ar: 'شركات توصيل' } } },
        ]),
      );
    http
      .expectOne((request) => request.url === PLATFORMS_URL)
      .flush(livePage([{ ...buildLiveDeliveryPlatform({ id: 1 }), store_id: 13 }]));
    const stores = http.expectOne(
      (request) => request.url === STORES_URL && request.params.get('category_id') === '7',
    );
    expect(stores.request.params.get('per_page')).toBe('100');
    stores.flush({
      items: [
        { id: '12', name: 'شركة مكوك', logoUrl: null },
        { id: '13', name: 'شركة طلباتي', logoUrl: null },
      ],
      totalCount: 2,
    });

    expect(await response).toEqual({
      isCategoryMissing: false,
      companies: [{ id: '12', name: 'شركة مكوك', logoUrl: null }],
    });
  });

  it('says when there is no delivery category yet, and asks for no places', async () => {
    const response = firstValueFrom(repository.getDeliveryCompanies());

    http
      .expectOne((request) => request.url === CATEGORIES_URL)
      .flush(livePage([{ id: 3, name: 'restaurants' }]));
    http.expectOne((request) => request.url === PLATFORMS_URL).flush(livePage([]));

    expect(await response).toEqual({ isCategoryMissing: true, companies: [] });
  });

  it('adds a platform from the company page, with its logo file', async () => {
    const response = firstValueFrom(
      repository.createPlatform(buildDeliveryPlatformDraft({ companyId: '12' })),
    );

    http.expectOne(`${STORES_URL}/12`).flush({
      data: {
        id: '12',
        name: 'شركة مكوك',
        logoUrl: 'https://api.test/storage/makkouk.png',
        contact: { website: 'https://makkouk.com' },
      },
    });
    http
      .expectOne('https://api.test/storage/makkouk.png')
      .flush(new Blob(['png'], { type: 'image/png' }));
    const request = http.expectOne(PLATFORMS_URL);
    expect(request.request.method).toBe('POST');
    const form = request.request.body as FormData;
    expect(form.get('store_id')).toBe('12');
    expect(form.get('name[ar]')).toBe('شركة مكوك');
    expect(form.get('logo')).toBeInstanceOf(File);
    request.flush({ data: buildLiveDeliveryPlatform({ id: 9 }) });
    expect((await response).id).toBe('9');
  });

  it('still adds the platform when the logo file cannot be read', async () => {
    const response = firstValueFrom(
      repository.createPlatform(buildDeliveryPlatformDraft({ companyId: '12' })),
    );

    http.expectOne(`${STORES_URL}/12`).flush({
      data: { id: '12', name: 'شركة مكوك', logoUrl: 'https://api.test/storage/makkouk.png' },
    });
    http
      .expectOne('https://api.test/storage/makkouk.png')
      .error(new ProgressEvent('error'));
    const request = http.expectOne(PLATFORMS_URL);
    expect((request.request.body as FormData).has('logo')).toBe(false);
    request.flush({ data: buildLiveDeliveryPlatform({ id: 9 }) });
    expect((await response).id).toBe('9');
  });

  it('reads the saved platform first, so its name and link stay as they are', async () => {
    const response = firstValueFrom(
      repository.updatePlatform('9', buildDeliveryPlatformDraft({ sortOrder: 2 })),
    );

    answerPlatform('9', buildLiveDeliveryPlatform({ id: 9, name: 'makkouk' }));
    const request = http.expectOne(`${PLATFORMS_URL}/9`);
    expect(request.request.method).toBe('POST');
    const form = request.request.body as FormData;
    expect(form.get('_method')).toBe('PUT');
    expect(form.get('name[en]')).toBe('makkouk');
    expect(form.get('sort_order')).toBe('2');
    request.flush({ data: buildLiveDeliveryPlatform({ id: 9 }) });
    expect((await response).id).toBe('9');
  });

  it('flips the switch only when the platform is not already in that state', async () => {
    const response = firstValueFrom(repository.setPlatformStatus('9', 'suspended'));

    answerPlatform('9', buildLiveDeliveryPlatform({ id: 9, is_active: true }));
    const request = http.expectOne(`${PLATFORMS_URL}/9/status`);
    expect(request.request.method).toBe('PATCH');
    request.flush({ data: buildLiveDeliveryPlatform({ id: 9, is_active: false }) });
    expect((await response).status).toBe('suspended');
  });

  it('sends nothing when the platform is already in that state', async () => {
    const response = firstValueFrom(repository.setPlatformStatus('9', 'active'));

    answerPlatform('9', buildLiveDeliveryPlatform({ id: 9, is_active: true }));

    expect((await response).status).toBe('active');
  });

  it('deletes a platform by its id', async () => {
    const response = firstValueFrom(repository.deletePlatform('9'), { defaultValue: undefined });

    const request = http.expectOne(`${PLATFORMS_URL}/9`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ status: true });
    await response;
  });

  it('builds each linked store from its page and its link to this platform', async () => {
    const response = firstValueFrom(
      repository.getLinkedStores('9', { search: ' المدينة ', categoryId: '1' }),
    );

    const list = http.expectOne((candidate) => candidate.url === `${PLATFORMS_URL}/9/stores`);
    expect(list.request.params.get('search')).toBe('المدينة');
    expect(list.request.params.get('category_id')).toBe('1');
    list.flush(livePage([{ id: 4 }]));
    http.expectOne(`${STORES_URL}/4`).flush({
      data: {
        id: '4',
        name: 'مطعم المدينة',
        logoUrl: null,
        mainCategory: { id: '1', name: 'مطاعم' },
        location: { governorate: { id: '1', name: 'دمشق' }, area: null },
      },
    });
    http.expectOne(`${STORES_URL}/4/delivery-links`).flush({
      data: [
        buildLiveStoreDeliveryLink({ deliveryPlatformId: '2', url: 'https://other.test' }),
        buildLiveStoreDeliveryLink({ deliveryPlatformId: '9', url: 'https://tawseel.test/4' }),
      ],
    });

    const [store] = await response;
    expect(store.name).toBe('مطعم المدينة');
    expect(store.storeUrl).toBe('https://tawseel.test/4');
  });

  it('answers an empty list without asking for store pages', async () => {
    const response = firstValueFrom(
      repository.getLinkedStores('9', { search: '', categoryId: null }),
    );

    http
      .expectOne((candidate) => candidate.url === `${PLATFORMS_URL}/9/stores`)
      .flush(livePage([]));

    expect(await response).toEqual([]);
  });
});
