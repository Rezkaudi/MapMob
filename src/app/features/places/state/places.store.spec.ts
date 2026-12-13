import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { PlaceRepository } from '../data/place.repository';
import { createPlace } from '../testing/place-fixture';
import { PlacesStore } from './places.store';

const PLACE = createPlace();
const EMPTY_COUNTS = { all: 0, active: 0, pending: 0, suspended: 0 };

function createStore(repository: Partial<PlaceRepository>) {
  TestBed.configureTestingModule({
    providers: [
      PlacesStore,
      {
        provide: PlaceRepository,
        useValue: { getStatusCounts: () => of(EMPTY_COUNTS), ...repository },
      },
    ],
  });
  return TestBed.inject(PlacesStore);
}

describe('PlacesStore', () => {
  it('loads places and the total count', () => {
    const store = createStore({ getPlaces: () => of({ items: [PLACE], totalCount: 1 }) });

    store.loadPlaces();

    expect(store.places()).toEqual([PLACE]);
    expect(store.totalCount()).toBe(1);
  });

  it('reports no results when the loaded list is empty and not loading', () => {
    const store = createStore({ getPlaces: () => of({ items: [], totalCount: 0 }) });

    store.loadPlaces();

    expect(store.hasNoResults()).toBe(true);
  });

  it('tells an empty platform apart from a filter that matches nothing', () => {
    const store = createStore({ getPlaces: () => of({ items: [], totalCount: 0 }) });

    store.loadPlaces();
    expect(store.isPlatformEmpty()).toBe(true);
    expect(store.hasNoMatches()).toBe(false);

    store.setCategoryFilter('مطعم');
    expect(store.isPlatformEmpty()).toBe(false);
    expect(store.hasNoMatches()).toBe(true);
  });

  it('counts the status and plan filters too, but not the sort', () => {
    const store = createStore({ getPlaces: () => of({ items: [], totalCount: 0 }) });

    store.setSort('rating');
    expect(store.hasActiveFilters()).toBe(false);

    store.setStatusFilter('pending');
    expect(store.hasActiveFilters()).toBe(true);

    store.setStatusFilter(null);
    store.setPlanFilter('golden-plan');
    expect(store.hasActiveFilters()).toBe(true);
  });

  it('clears every filter and the sort, back on the first page', () => {
    const queries: string[] = [];
    const store = createStore({
      getPlaces: (query) => {
        queries.push(
          `${query.search}|${query.status}|${query.category}|${query.plan}|${query.sort}`,
        );
        return of({ items: [], totalCount: 0 });
      },
    });
    store.setSearch('حياة');
    store.setStatusFilter('pending');
    store.setCategoryFilter('مطعم');
    store.setPlanFilter('golden-plan');
    store.setSort('rating');
    store.changePage(2);

    store.resetFilters();
    store.loadPlaces();

    expect(store.hasActiveFilters()).toBe(false);
    expect(store.pageIndex()).toBe(0);
    expect(queries.at(-1)).toBe('undefined|undefined|undefined|undefined|undefined');
  });

  it('setStatusFilter resets to the first page and reloads with the filter', () => {
    let requestedStatus: string | undefined;
    const store = createStore({
      getPlaces: (query) => {
        requestedStatus = query.status;
        return of({ items: [], totalCount: 0 });
      },
    });

    store.setStatusFilter('pending');

    expect(requestedStatus).toBe('pending');
    expect(store.pageIndex()).toBe(0);
  });

  it('passes the category, plan and sort filters to the repository', () => {
    const seen: string[] = [];
    const store = createStore({
      getPlaces: (query) => {
        seen.push(`${query.category}|${query.plan}|${query.sort}`);
        return of({ items: [], totalCount: 0 });
      },
    });

    store.setCategoryFilter('مطعم');
    store.setPlanFilter('golden-plan');
    store.setSort('rating');

    expect(seen.at(-1)).toBe('مطعم|golden-plan|rating');
  });

  it('loads the status counts behind the chips', () => {
    const store = createStore({
      getPlaces: () => of({ items: [], totalCount: 0 }),
      getStatusCounts: () => of({ all: 120, active: 90, pending: 10, suspended: 20 }),
    });

    store.loadStatusCounts();

    expect(store.statusCounts().all).toBe(120);
    expect(store.statusCounts().active).toBe(90);
  });

  it('tracks how many rows are selected', () => {
    const store = createStore({
      getPlaces: () => of({ items: [PLACE, createPlace({ id: 'place-2' })], totalCount: 2 }),
    });
    store.loadPlaces();

    store.toggleSelected('place-1');

    expect(store.selectedCount()).toBe(1);
    expect(store.hasSelection()).toBe(true);
    expect(store.areAllVisibleSelected()).toBe(false);
  });

  it('toggleAllVisible selects every loaded row, then clears them', () => {
    const store = createStore({
      getPlaces: () => of({ items: [PLACE, createPlace({ id: 'place-2' })], totalCount: 2 }),
    });
    store.loadPlaces();

    store.toggleAllVisible();
    expect(store.areAllVisibleSelected()).toBe(true);

    store.toggleAllVisible();
    expect(store.selectedCount()).toBe(0);
  });

  it('drops the selection when the filter changes', () => {
    const store = createStore({ getPlaces: () => of({ items: [PLACE], totalCount: 1 }) });
    store.loadPlaces();
    store.toggleSelected('place-1');

    store.setStatusFilter('active');

    expect(store.selectedCount()).toBe(0);
  });
});

describe('PlacesStore writes', () => {
  it('sends the status change, then reloads the rows and the counts', async () => {
    let loadCount = 0;
    let countsCount = 0;
    let saved = '';
    const store = createStore({
      getPlaces: () => {
        loadCount += 1;
        return of({ items: [PLACE], totalCount: 1 });
      },
      getStatusCounts: () => {
        countsCount += 1;
        return of(EMPTY_COUNTS);
      },
      setPlacesStatus: (ids, status) => {
        saved = `${ids.join(',')}|${status}`;
        return of(undefined);
      },
    });
    store.loadPlaces();

    expect(await store.changeStatus(['place-1'], 'suspended')).toBe(true);

    expect(saved).toBe('place-1|suspended');
    expect(loadCount).toBe(2);
    expect(countsCount).toBe(1);
  });

  it('drops the ticked rows once a delete goes through', async () => {
    const store = createStore({
      getPlaces: () => of({ items: [PLACE], totalCount: 1 }),
      deletePlaces: () => of(undefined),
    });
    store.loadPlaces();
    store.toggleSelected('place-1');

    expect(await store.deletePlaces(['place-1'])).toBe(true);

    expect(store.selectedCount()).toBe(0);
  });

  it('steps back a page when the delete empties the last one', async () => {
    const store = createStore({
      getPlaces: () => of({ items: [PLACE], totalCount: 9 }),
      deletePlaces: () => of(undefined),
    });
    store.changePage(1);

    await store.deletePlaces(['place-1']);

    expect(store.pageIndex()).toBe(0);
  });

  it('keeps the failure message when a write fails', async () => {
    const store = createStore({
      getPlaces: () => of({ items: [PLACE], totalCount: 1 }),
      deletePlaces: () => throwError(() => new Error('تعذر الحذف')),
    });

    expect(await store.deletePlaces(['place-1'])).toBe(false);
    expect(store.saveError()).toBe('تعذر الحذف');
  });

  it('exports the ticked rows, or the whole filtered list', async () => {
    const requests: string[] = [];
    const store = createStore({
      getPlaces: () => of({ items: [PLACE], totalCount: 1 }),
      exportPlaces: (request) => {
        requests.push(`${request.query.status}|${request.ids.join(',')}`);
        return of(new Blob(['csv']));
      },
    });
    store.setStatusFilter('active');

    expect(await store.exportPlaces(['place-1'])).toBeInstanceOf(Blob);
    expect(await store.exportPlaces([])).toBeInstanceOf(Blob);

    expect(requests).toEqual(['active|place-1', 'active|']);
    expect(store.isExporting()).toBe(false);
  });

  it('keeps the failure message when the export fails', async () => {
    const store = createStore({
      getPlaces: () => of({ items: [PLACE], totalCount: 1 }),
      exportPlaces: () => throwError(() => new Error('تعذر التصدير')),
    });

    expect(await store.exportPlaces([])).toBeNull();
    expect(store.saveError()).toBe('تعذر التصدير');
  });

  it('loads the category filter choices', () => {
    const options = [{ value: '9', label: 'متجر' }];
    const store = createStore({ getCategoryOptions: () => of(options) });

    store.loadCategoryOptions();

    expect(store.categoryOptions()).toEqual(options);
  });

  it('loads the plan filter choices from the repository', () => {
    const options = [
      { value: 'free', label: 'مجانية' },
      { value: 'كاش', label: 'كاش' },
    ];
    const store = createStore({ getPlanOptions: () => of(options) });

    store.loadPlanOptions();

    expect(store.planOptions()).toEqual(options);
  });
});
