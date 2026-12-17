import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { CLOCK } from '../../../core/config/clock';
import { buildLiveDeliveryPlatform } from '../../../shared/testing/live-delivery-platform-fixture';
import { LIVE_GOLD_PLAN } from '../../../shared/testing/live-plan-fixture';
import { buildLiveStoreDeliveryLink } from '../../../shared/testing/live-store-delivery-link-fixture';
import { LIVE_PLACE_FORM_OPTIONS } from '../testing/live-place-choices-fixture';
import { buildPlaceSaveRequest } from '../testing/place-save-request-fixture';
import { PlaceHttpRepository } from './place-http.repository';
import { toPlaceFormChoices } from './live-place-choices';
import { PlaceWriter } from './place-writer';

const BASE_URL = 'https://api.test';
const STORES_URL = `${BASE_URL}/admin/stores`;
const PLANS_URL = `${BASE_URL}/admin/plans`;
const PLATFORMS_URL = `${BASE_URL}/admin/deliveryplatforms`;
const PRODUCTS_URL = `${BASE_URL}/admin/products`;
const TAWSEEL = buildLiveDeliveryPlatform({ id: 1, name: 'tawseel' });

const LIVE_ROW = {
  id: '4',
  code: 'PL-0004',
  name: 'happy store',
  publicUrl: null,
  logoUrl: null,
  category: null,
  governorate: null,
  rating: 4,
  reviewCount: 0,
  status: 'active',
  planTier: 'free',
  createdAt: '2026-10-03T19:59:36Z',
};

describe('PlaceHttpRepository', () => {
  let repository: PlaceHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PlaceHttpRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: BASE_URL },
        { provide: CLOCK, useValue: () => new Date('2026-10-11T10:00:00Z') },
      ],
    });
    repository = TestBed.inject(PlaceHttpRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function answerPlans(): void {
    http.expectOne(PLANS_URL).flush({ data: [LIVE_GOLD_PLAN] });
  }

  // The server refuses more than 100 rows a page, so every list is read 100 at a time.
  function answerPlatforms(): void {
    const request = http.expectOne((candidate) => candidate.url === PLATFORMS_URL);
    expect(request.request.params.get('per_page')).toBe('100');
    request.flush({ data: [TAWSEEL], meta: { current_page: 1, last_page: 1 } });
  }

  function answerList(path: string, rows: readonly object[]): void {
    http
      .expectOne((candidate) => candidate.url === `${BASE_URL}/admin/${path}`)
      .flush({ data: rows, meta: { current_page: 1, last_page: 1 } });
  }

  it('asks the stores route for a page with the server filter names', async () => {
    const response = firstValueFrom(
      repository.getPlaces({
        pageIndex: 1,
        pageSize: 8,
        search: 'happy',
        status: 'suspended',
        category: '9',
        plan: 'free',
        sort: 'name',
      }),
    );

    answerPlans();
    const request = http.expectOne((candidate) => candidate.url === STORES_URL);
    const params = request.request.params;
    expect(params.get('page')).toBe('2');
    expect(params.get('per_page')).toBe('8');
    expect(params.get('search')).toBe('happy');
    expect(params.get('status')).toBe('inactive');
    expect(params.get('category_id')).toBe('9');
    expect(params.get('plan_tier')).toBe('free');
    expect(params.get('sort_by')).toBe('name_asc');
    request.flush({ items: [], totalCount: 0 });

    expect(await response).toEqual({ items: [], totalCount: 0 });
  });

  it('filters by the slug of the picked plan and reads the row back by the plan name', async () => {
    const response = firstValueFrom(
      repository.getPlaces({ pageIndex: 0, pageSize: 8, plan: 'golden-plan' }),
    );

    answerPlans();
    const request = http.expectOne((candidate) => candidate.url === STORES_URL);
    expect(request.request.params.get('plan_tier')).toBe('golden-plan');
    request.flush({
      items: [
        {
          ...LIVE_ROW,
          planTier: undefined,
          plan: { id: '1', name: 'الباقة الذهبية', slug: 'golden-plan' },
        },
      ],
      totalCount: 1,
    });

    expect((await response).items[0].plan).toEqual({
      slug: 'golden-plan',
      name: 'الباقة الذهبية',
      tone: 'premium',
    });
  });

  it('offers every plan by name in the plan filter, free first', async () => {
    const response = firstValueFrom(repository.getPlanOptions());

    answerPlans();

    expect(await response).toEqual([
      { value: 'free', label: 'مجانية' },
      { value: 'golden-plan', label: 'الباقة الذهبية' },
    ]);
  });

  it('still lists the places when the plans are refused, as a places-only role cannot read them', async () => {
    const response = firstValueFrom(repository.getPlaces({ pageIndex: 0, pageSize: 8 }));

    http
      .expectOne(PLANS_URL)
      .flush({ message: 'ليس لديك صلاحية' }, { status: 403, statusText: 'Forbidden' });
    http
      .expectOne((candidate) => candidate.url === STORES_URL)
      .flush({ items: [LIVE_ROW], totalCount: 1 });

    const page = await response;
    expect([page.items.map((place) => place.id), page.totalCount]).toEqual([[LIVE_ROW.id], 1]);
  });

  it('loads the plans once for many pages', () => {
    repository.getPlaces({ pageIndex: 0, pageSize: 8 }).subscribe();
    answerPlans();
    http.expectOne((candidate) => candidate.url === STORES_URL).flush({ items: [], totalCount: 0 });

    repository.getPlaces({ pageIndex: 1, pageSize: 8 }).subscribe();
    http.expectNone(PLANS_URL);
    http.expectOne((candidate) => candidate.url === STORES_URL).flush({ items: [], totalCount: 0 });
  });

  it('asks for the best rated first, and sends "latest" for newest', () => {
    repository.getPlaces({ pageIndex: 0, pageSize: 8, sort: 'rating' }).subscribe();
    repository.getPlaces({ pageIndex: 0, pageSize: 8, sort: 'newest' }).subscribe();
    answerPlans();

    const [byRating, newest] = http.match((candidate) => candidate.url === STORES_URL);
    expect(byRating.request.params.get('sort_by')).toBe('rating_desc');
    expect(newest.request.params.get('sort_by')).toBe('latest');
    byRating.flush({ items: [], totalCount: 0 });
    newest.flush({ items: [], totalCount: 0 });
  });

  it('reads the status counts', async () => {
    const counts = { all: 4, active: 3, suspended: 1, pending: 0 };
    const response = firstValueFrom(repository.getStatusCounts());

    http.expectOne(`${BASE_URL}/admin/places/statuscounts`).flush({ data: counts });

    expect(await response).toEqual(counts);
  });

  function flushPlace(products: readonly object[]): void {
    http.expectOne(`${STORES_URL}/1`).flush({
      data: {
        id: '1',
        code: 'PL-0001',
        name: 'متجر',
        status: 'active',
        mainCategory: null,
        subCategory: null,
        isOpenNow: false,
        owner: null,
        contact: null,
        location: null,
        workingHours: [],
        subscription: null,
        images: [],
        videos: [],
        products,
        offers: [],
        createdAt: '2026-10-03T19:59:36+00:00',
        updatedAt: '2026-10-11T09:00:00+00:00',
      },
    });
  }

  function flushProductRows(rows: readonly object[]): void {
    http
      .expectOne(
        (request) => request.url === PRODUCTS_URL && request.params.get('store_id') === '1',
      )
      .flush({ data: rows, meta: { current_page: 1, last_page: 1 } });
  }

  it('reads one place', async () => {
    const response = firstValueFrom(repository.getPlace('1'));
    answerPlans();

    flushPlace([]);
    http
      .expectOne(`${STORES_URL}/1/delivery-links`)
      .flush({ data: [buildLiveStoreDeliveryLink({ url: 'https://tawseel.com/1' })] });
    answerPlatforms();
    flushProductRows([]);

    const place = await response;
    expect(place.name).toBe('متجر');
    expect(place.deliveryLinks.map((link) => [link.platform.name, link.storeUrl])).toEqual([
      ['tawseel', 'https://tawseel.com/1'],
    ]);
  });

  it('takes each product availability from the product list, since the place page always says unavailable', async () => {
    const response = firstValueFrom(repository.getPlace('1'));
    answerPlans();

    const product = {
      name: 'منتج',
      price: 100,
      currency: 'SYP',
      imageUrl: null,
      isAvailable: false,
    };
    flushPlace([
      { ...product, id: '77' },
      { ...product, id: '78' },
    ]);
    http.expectOne(`${STORES_URL}/1/delivery-links`).flush({ data: [] });
    answerPlatforms();
    flushProductRows([
      { id: 77, store_id: 1, status: 'active' },
      { id: 78, store_id: 1, status: 'inactive' },
    ]);

    const place = await response;
    expect(place.products.map((one) => [one.id, one.isAvailable])).toEqual([
      ['77', true],
      ['78', false],
    ]);
  });

  it('takes each product English name from the product list, since the place page sends one language', async () => {
    const response = firstValueFrom(repository.getPlace('1'));
    answerPlans();

    flushPlace([{ id: '77', name: 'منتج', price: 100, currency: 'SYP', imageUrl: null }]);
    http.expectOne(`${STORES_URL}/1/delivery-links`).flush({ data: [] });
    answerPlatforms();
    flushProductRows([
      {
        id: 77,
        store_id: 1,
        status: 'active',
        translations: { name: { ar: 'منتج', en: 'Product' } },
      },
    ]);

    expect((await response).products[0].englishName).toBe('Product');
  });

  it('suspends places with the word the server keeps for it', async () => {
    const response = firstValueFrom(repository.setPlacesStatus(['1', '2'], 'suspended'));

    const request = http.expectOne({ method: 'PATCH', url: `${STORES_URL}/status` });
    expect(request.request.body).toEqual({ ids: ['1', '2'], status: 'inactive' });
    request.flush({ updatedCount: 2 });

    await response;
  });

  it('deletes the named places in one call', async () => {
    const response = firstValueFrom(repository.deletePlaces(['1']));

    const request = http.expectOne({ method: 'DELETE', url: STORES_URL });
    expect(request.request.body).toEqual({ ids: ['1'] });
    request.flush({});

    await response;
  });

  it('asks the export route for a file, naming the ticked rows', async () => {
    const response = firstValueFrom(
      repository.exportPlaces({
        query: { pageIndex: 0, pageSize: 8, category: '9' },
        ids: ['1', '2'],
      }),
    );

    const request = http.expectOne((candidate) => candidate.url === `${STORES_URL}/export`);
    expect(request.request.responseType).toBe('blob');
    expect(request.request.params.get('category_id')).toBe('9');
    expect(request.request.params.getAll('ids[]')).toEqual(['1', '2']);
    expect(request.request.params.has('page')).toBe(false);
    request.flush(new Blob(['name']));

    expect(await response).toBeInstanceOf(Blob);
  });

  it('reads the form choices from the store form options and the admin platforms', async () => {
    const response = firstValueFrom(repository.getPlaceFormChoices());

    http.expectOne(`${STORES_URL}/formoptions`).flush({ data: LIVE_PLACE_FORM_OPTIONS });
    answerPlatforms();
    answerPlans();

    const choices = await response;
    expect(choices.governorates[0].areas[0].name).toBe('tartus city');
    expect(choices.deliveryPlatforms.map((platform) => platform.id)).toEqual(['1']);
    expect(choices.plans.map((plan) => plan.name)).toEqual(['مجانية', 'الباقة الذهبية']);
  });

  it('builds the choices from the category, region and city lists when the form options fail', async () => {
    const response = firstValueFrom(repository.getPlaceFormChoices());

    http
      .expectOne(`${STORES_URL}/formoptions`)
      .flush({ message: 'Column not found' }, { status: 500, statusText: 'Server Error' });
    answerPlatforms();
    answerPlans();
    answerList('categories', [{ id: 8, parent_id: null, name: 'صيدلية' }]);
    answerList('regions', [{ id: 6, name: { ar: 'طرطوس', en: 'Tartous' } }]);
    answerList('cities', [{ id: 7, region_id: 6, name: { ar: 'مدينة طرطوس', en: 'tartus city' } }]);

    const choices = await response;
    expect(choices.mainCategories.map((category) => category.name)).toEqual(['صيدلية']);
    expect(choices.governorates[0].areas).toEqual([{ id: '7', name: 'مدينة طرطوس' }]);
  });

  it('saves a place through the writer with the choices the form has, reading only the plans', async () => {
    const saves: unknown[][] = [];
    TestBed.inject(PlaceWriter).save = (...args: unknown[]) => {
      saves.push(args);
      return of('52');
    };
    const choices = toPlaceFormChoices(LIVE_PLACE_FORM_OPTIONS, [], []);
    const response = firstValueFrom(repository.savePlace(null, buildPlaceSaveRequest(), choices));

    http.expectNone(`${STORES_URL}/formoptions`);
    answerPlans();

    expect(await response).toBe('52');
    expect(saves).toHaveLength(1);
    expect(saves[0][2]).toBe(choices);
  });

  it('reads the category filter choices from the form options', async () => {
    const response = firstValueFrom(repository.getCategoryOptions());

    http.expectOne(`${STORES_URL}/formoptions`).flush({
      data: { mainCategories: [{ id: '9', name: 'متجر', subCategories: [] }], governorates: [] },
    });

    expect(await response).toEqual([{ value: '9', label: 'متجر' }]);
  });
});
