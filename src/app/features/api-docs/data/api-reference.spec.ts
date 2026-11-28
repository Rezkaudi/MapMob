import { countEndpoints } from '../state/count-endpoints';
import { pathParamNames } from '../state/path-params';
import { API_FEATURES } from './api-features';
import { MAPMOB_API_REFERENCE } from './api-reference';
import { DATABASE_DOMAINS } from './database-domains';

const endpoints = API_FEATURES.flatMap((feature) => feature.endpoints);
const tables = DATABASE_DOMAINS.flatMap((domain) => domain.tables);

interface ExampleValue {
  readonly endpointId: string;
  readonly key: string;
  readonly value: unknown;
}

/** Every key and value inside every request and response example, however deep. */
function exampleValues(): ExampleValue[] {
  const found: ExampleValue[] = [];
  const walk = (endpointId: string, value: unknown, key: string) => {
    found.push({ endpointId, key, value });
    if (Array.isArray(value)) {
      value.forEach((item) => walk(endpointId, item, key));
    } else if (value && typeof value === 'object') {
      Object.entries(value).forEach(([childKey, child]) => walk(endpointId, child, childKey));
    }
  };
  for (const endpoint of endpoints) {
    walk(endpoint.id, endpoint.body?.example, '');
    walk(endpoint.id, endpoint.response.example, '');
  }
  return found;
}

const MOMENT = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(Z|[+-]\d\d:\d\d)$/;
const DAY = /^\d{4}-\d\d-\d\d$/;

describe('the API reference data', () => {
  it('lists every call both apps make, the three the place form needs, and me/logout for each app', () => {
    expect(countEndpoints(API_FEATURES).total).toBe(205);
  });

  it('keeps one shared list of social platforms the place form adds to', () => {
    const social = API_FEATURES.find((feature) => feature.id === 'social-platforms');
    const calls = social?.endpoints.map((endpoint) => `${endpoint.method} ${endpoint.path}`);

    expect(calls).toEqual(['GET /social-platforms', 'POST /social-platforms']);
  });

  it('saves a place with its social links, not single social fields', () => {
    const places = API_FEATURES.find((feature) => feature.id === 'places');
    const create = places?.endpoints.find((endpoint) => endpoint.id === 'places-create');
    const names = create?.body?.fields.map((one) => one.name) ?? [];

    expect(names).toContain('socialLinks[n][platform]');
    expect(names).toContain('socialLinks[n][type]');
    expect(names.some((name) => /facebook|instagram|telegram|whatsapp/.test(name))).toBe(false);
  });

  it('lets the admin download the statistics page as a file, one period per chart', () => {
    const reports = API_FEATURES.find((feature) => feature.id === 'reports');
    const download = reports?.endpoints.find((endpoint) => endpoint.id === 'reports-export');

    expect(download?.method).toBe('GET');
    expect(download?.path).toBe('/reports/export');
    expect(download?.response.contentType).toBe('text/csv');
    expect(download?.queryParams?.map((param) => param.name)).toEqual([
      'growthPeriod',
      'usagePeriod',
      'revenuePeriod',
    ]);
  });

  it('lets the admin correct or delete a recorded payment', () => {
    const payments = API_FEATURES.find((feature) => feature.id === 'payments');
    const update = payments?.endpoints.find((endpoint) => endpoint.id === 'payments-update');
    const remove = payments?.endpoints.find((endpoint) => endpoint.id === 'payments-delete');

    expect(update).toMatchObject({ method: 'PUT', path: '/payments/{id}' });
    expect(update?.body?.fields.map((field) => field.name)).toEqual([
      'amount',
      'currency',
      'paidOn',
      'notes',
    ]);
    expect(remove).toMatchObject({ method: 'DELETE', path: '/payments/{id}' });
  });

  it('keeps every /owner path in the place owner app and every other path in the admin dashboard', () => {
    const misplaced = API_FEATURES.flatMap((feature) =>
      feature.endpoints
        .filter((endpoint) => endpoint.path.startsWith('/owner/') !== (feature.app === 'owner'))
        .map((endpoint) => endpoint.id),
    );

    expect(misplaced).toEqual([]);
  });

  it('never gives an owner app call an admin role permission', () => {
    const ownerFeatures = API_FEATURES.filter((feature) => feature.app === 'owner');
    const withRole = ownerFeatures.flatMap((feature) =>
      feature.endpoints
        .filter((endpoint) => feature.permissionModule || endpoint.permission)
        .map((endpoint) => endpoint.id),
    );

    expect(withRole).toEqual([]);
  });

  it('lists the seven calls of the delivery platforms screen', () => {
    const platformPaths = endpoints
      .filter((endpoint) => endpoint.path.startsWith('/delivery-platforms'))
      .map((endpoint) => `${endpoint.method} ${endpoint.path}`);

    expect(platformPaths).toEqual([
      'GET /delivery-platforms',
      'GET /delivery-platforms/summary',
      'POST /delivery-platforms',
      'PUT /delivery-platforms/{id}',
      'PATCH /delivery-platforms/{id}/status',
      'DELETE /delivery-platforms/{id}',
      'GET /delivery-platforms/{id}/stores',
    ]);
  });

  it('documents the "join us as a provider" page: read and save, with its sign-up form link', () => {
    const contentFeature = API_FEATURES.find((feature) => feature.id === 'content');
    const joinCalls = contentFeature?.endpoints.filter((endpoint) =>
      endpoint.path.endsWith('/provider-join'),
    );

    expect(joinCalls?.map((endpoint) => endpoint.method)).toEqual(['GET', 'PUT']);
    expect(joinCalls?.[1].body?.fields?.map((bodyField) => bodyField.name)).toContain(
      'registrationFormUrl',
    );
    expect(joinCalls?.[0].response.example).toHaveProperty('registrationFormUrl');
  });

  it('makes the merchant sign-in with the place: email, phone and password, email and phone fixed and the password kept on update', () => {
    const create = endpoints.find((endpoint) => endpoint.id === 'places-create');
    const update = endpoints.find((endpoint) => endpoint.id === 'places-update');
    const createField = (name: string) => create?.body?.fields.find((one) => one.name === name);
    const updateField = (name: string) => update?.body?.fields.find((one) => one.name === name);

    expect(createField('ownerEmail')?.isRequired).toBe(true);
    expect(createField('ownerPassword')?.isRequired).toBe(true);
    expect(updateField('ownerEmail')).toBeUndefined();
    expect(updateField('ownerPhone')).toBeUndefined();
    expect(updateField('ownerPassword')?.isRequired).toBe(false);
    expect(createField('ownerExtraPhone')).toBeUndefined();
    expect(create?.body?.example).toMatchObject({ ownerEmail: expect.any(String) });
    expect(update?.body?.example).not.toHaveProperty('ownerPassword');
    expect(update?.body?.example).not.toHaveProperty('ownerEmail');
    expect(update?.body?.example).not.toHaveProperty('ownerPhone');
    expect(create?.response.example).toMatchObject({ owner: { email: expect.any(String) } });
    expect(update?.notes?.join(' ')).toContain(
      'ownerEmail and ownerPhone are set when the place is added and never change',
    );
  });

  it('keeps the merchant sign-in in place_owner_accounts, not a second owner phone on the place', () => {
    const places = tables.find((table) => table.name === 'places');

    expect(places?.columns.map((column) => column.name)).not.toContain('owner_extra_phone');
  });

  it('lists the nine calls of the games screen and its add and edit pages, right after payments', () => {
    const gamesFeature = API_FEATURES.find((feature) => feature.id === 'games');
    const ids = API_FEATURES.map((feature) => feature.id);

    expect(gamesFeature?.screen).toBe('/admin/games');
    expect(gamesFeature?.permissionModule).toBe('offers');
    expect(ids[ids.indexOf('payments') + 1]).toBe('games');
    expect(
      gamesFeature?.endpoints.map((endpoint) => `${endpoint.method} ${endpoint.path}`),
    ).toEqual([
      'GET /games',
      'GET /games/summary',
      'GET /games/{id}',
      'POST /games',
      'PUT /games/{id}',
      'DELETE /games/{id}',
      'GET /games/winners',
      'PATCH /games/winners/{id}/delivery',
      'GET /games/winners/export',
    ]);
  });

  it('stores the games, their questions, votes and winners', () => {
    const names = tables.map((table) => table.name);
    expect(names).toEqual(
      expect.arrayContaining([
        'games',
        'game_questions',
        'game_options',
        'game_votes',
        'game_winners',
      ]),
    );
  });

  it('lists the five calls of the admin stories screen, guarded by the places permissions', () => {
    const storiesFeature = API_FEATURES.find((feature) => feature.id === 'stories');
    const storyPaths = storiesFeature?.endpoints.map(
      (endpoint) => `${endpoint.method} ${endpoint.path}`,
    );

    expect(storiesFeature?.screen).toBe('/admin/stories');
    expect(storiesFeature?.permissionModule).toBe('places');
    expect(storyPaths).toEqual([
      'GET /stories',
      'GET /stories/summary',
      'PATCH /stories/{id}/visibility',
      'DELETE /stories/{id}',
      'GET /stories/export',
    ]);
  });

  it('lists the stories screen right after the ads, as the sidebar does', () => {
    const ids = API_FEATURES.map((feature) => feature.id);

    expect(ids[ids.indexOf('ads') + 1]).toBe('stories');
  });

  it('stores when an admin hid a story', () => {
    const stories = tables.find((table) => table.name === 'place_stories');
    const hiddenAt = stories?.columns.find((column) => column.name === 'hidden_at');

    expect(hiddenAt).toEqual(expect.objectContaining({ type: 'timestamp', isNullable: true }));
    expect(stories?.servedAs).toContain('/stories');
  });

  it('lists the thirty-nine calls of the place owner area', () => {
    const ownerPaths = endpoints
      .filter((endpoint) => endpoint.path.startsWith('/owner/'))
      .map((endpoint) => `${endpoint.method} ${endpoint.path}`);

    expect(ownerPaths).toEqual([
      'POST /owner/auth/login',
      'POST /owner/auth/password/forgot',
      'POST /owner/auth/password/verify-code',
      'POST /owner/auth/password/reset',
      'GET /owner/auth/me',
      'POST /owner/auth/logout',
      'GET /owner/overview',
      'GET /owner/overview/performance',
      'GET /owner/place',
      'PUT /owner/place',
      'GET /owner/products',
      'POST /owner/products',
      'PUT /owner/products/{id}',
      'DELETE /owner/products/{id}',
      'GET /owner/offers',
      'GET /owner/offers/{id}',
      'POST /owner/offers',
      'PUT /owner/offers/{id}',
      'POST /owner/offers/{id}/pause',
      'POST /owner/offers/{id}/resume',
      'DELETE /owner/offers/{id}',
      'GET /owner/stories',
      'POST /owner/stories',
      'PUT /owner/stories/{id}',
      'DELETE /owner/stories/{id}',
      'GET /owner/media',
      'POST /owner/media',
      'PUT /owner/media/{id}',
      'DELETE /owner/media/{id}',
      'GET /owner/reviews',
      'GET /owner/reviews/summary',
      'POST /owner/reviews/{id}/report',
      'GET /owner/subscription',
      'POST /owner/subscription/requests',
      'GET /owner/notifications',
      'PATCH /owner/notifications/{id}/read',
      'GET /owner/account',
      'PUT /owner/account',
      'PUT /owner/account/password',
    ]);
  });

  it('gives every endpoint and feature its own anchor', () => {
    const anchors = [
      ...API_FEATURES.map((feature) => feature.id),
      ...endpoints.map((endpoint) => endpoint.id),
    ];

    expect(new Set(anchors).size).toBe(anchors.length);
  });

  it('never gives two parts of the page the same anchor', () => {
    const pageSections = [
      'overview',
      'conventions',
      'endpoints',
      'database',
      'build-order',
      'open-questions',
      'export',
    ];
    const anchors = [
      ...pageSections,
      ...MAPMOB_API_REFERENCE.conventions.map((section) => section.id),
      ...API_FEATURES.map((feature) => feature.id),
      ...endpoints.map((endpoint) => endpoint.id),
      ...DATABASE_DOMAINS.map((domain) => domain.id),
      'db-whole',
    ];

    expect(anchors.filter((anchor, index) => anchors.indexOf(anchor) !== index)).toEqual([]);
  });

  it('never lists the same method and path twice', () => {
    const routes = endpoints.map((endpoint) => `${endpoint.method} ${endpoint.path}`);

    expect(new Set(routes).size).toBe(routes.length);
  });

  it('gives no body to a GET or a DELETE', () => {
    const readsAndDeletes = endpoints.filter(
      (one) => one.method === 'GET' || one.method === 'DELETE',
    );

    expect(readsAndDeletes.filter((endpoint) => endpoint.body).map((one) => one.id)).toEqual([]);
  });

  it('describes exactly the path names of each endpoint', () => {
    for (const endpoint of endpoints.filter((one) => one.pathParams)) {
      expect(endpoint.pathParams?.map((param) => param.name)).toEqual(
        pathParamNames(endpoint.path),
      );
    }
  });

  it('shows an example for every response that has a body', () => {
    const silent = endpoints.filter(
      (endpoint) =>
        endpoint.response.status !== 204 &&
        !endpoint.response.contentType &&
        endpoint.response.example === undefined,
    );

    expect(silent.map((endpoint) => endpoint.id)).toEqual([]);
  });

  it('points every key column at a real table and column', () => {
    const columnsByTable = new Map(
      tables.map((table) => [table.name, table.columns.map((column) => column.name)]),
    );
    const broken = tables.flatMap((table) =>
      table.columns
        .filter((column) => column.references)
        .filter((column) => {
          const [tableName, columnName] = (column.references ?? '').split('.');
          return !columnsByTable.get(tableName)?.includes(columnName);
        })
        .map((column) => `${table.name}.${column.name}`),
    );

    expect(broken).toEqual([]);
  });

  it('draws every table in exactly one diagram slot', () => {
    for (const domain of DATABASE_DOMAINS) {
      const drawn = domain.layout.flat();

      expect([...drawn].sort()).toEqual(domain.tables.map((table) => table.name).sort());
    }
  });

  it('draws every table exactly once in the complete ERD', () => {
    const drawn = MAPMOB_API_REFERENCE.wholeErdLayout.flat();

    expect([...drawn].sort()).toEqual(tables.map((table) => table.name).sort());
  });

  it('never defines the same table twice', () => {
    const names = tables.map((table) => table.name);

    expect(new Set(names).size).toBe(names.length);
  });

  it('describes only what to build, never the old backend', () => {
    // Screens are frontend routes, and the admin ones really live under /admin.
    const text = JSON.stringify(MAPMOB_API_REFERENCE, (key, value) =>
      key === 'screen' ? undefined : value,
    );

    expect(text).not.toMatch(
      /None of|not built|neither built|Postman|[^a-z]_method|live API|[Ll]ive name|[Ll]ive today|exists today|existingRoute|admin\/stores|admin\/regions|admin\/cities|admin\/reports/,
    );
  });

  it('sends null for a missing value, never an empty string', () => {
    const empty = exampleValues().filter((one) => one.value === '');

    expect(empty.map((one) => `${one.endpointId}.${one.key}`)).toEqual([]);
  });

  it('writes every ...At as an ISO moment and every ...On as a day', () => {
    const wrong = exampleValues().filter(
      ({ key, value }) =>
        value !== null &&
        ((/At$/.test(key) && !MOMENT.test(String(value))) ||
          (/On$/.test(key) && !DAY.test(String(value)))),
    );

    expect(wrong.map((one) => `${one.endpointId}.${one.key}=${String(one.value)}`)).toEqual([]);
  });

  it('names every percentage ...Percent', () => {
    const shares = exampleValues().filter(({ key }) => /share$/i.test(key));

    expect(shares.map((one) => `${one.endpointId}.${one.key}`)).toEqual([]);
  });

  it('calls a business a place and the top tier featured, everywhere', () => {
    // A screen is a frontend route: the owner area really lives under /merchant.
    const text = JSON.stringify([API_FEATURES, DATABASE_DOMAINS], (key, value) =>
      key === 'screen' ? undefined : value,
    );

    expect(text.match(/.{40}(company|merchant|premium).{20}/i)?.[0] ?? null).toBeNull();
  });

  it('never pages an export', () => {
    const paged = endpoints.filter(
      (endpoint) =>
        endpoint.path.endsWith('/export') &&
        endpoint.queryParams?.some(
          (param) => param.name === 'pageIndex' || param.name === 'pageSize',
        ),
    );

    expect(paged.map((endpoint) => endpoint.id)).toEqual([]);
  });

  it('names every multipart array field with []', () => {
    const plainArrays = endpoints
      .filter((endpoint) => endpoint.body?.contentType === 'multipart/form-data')
      .flatMap((endpoint) =>
        Object.entries(endpoint.body?.example as Record<string, unknown>)
          .filter(([key, value]) => Array.isArray(value) && !key.endsWith('[]'))
          .map(([key]) => `${endpoint.id}.${key}`),
      );

    expect(plainArrays).toEqual([]);
  });
});
