import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { PlaceRepository } from '../data/place.repository';
import { createPlaceDetail } from '../testing/place-detail-fixture';
import { PLACE_FORM_CHOICES_FIXTURE } from '../testing/place-form-choices-fixture';
import { buildPlaceSaveRequest } from '../testing/place-save-request-fixture';
import { PlaceFormStore } from './place-form.store';

function createStore(overrides: Partial<PlaceRepository> = {}) {
  const asked: string[] = [];
  const repository: Partial<PlaceRepository> = {
    getPlace: (id) => {
      asked.push(id);
      return of(createPlaceDetail({ id }));
    },
    getPlaceFormChoices: () => of(PLACE_FORM_CHOICES_FIXTURE),
    ...overrides,
  };
  TestBed.configureTestingModule({
    providers: [PlaceFormStore, { provide: PlaceRepository, useValue: repository }],
  });
  return { store: TestBed.inject(PlaceFormStore), asked };
}

describe('PlaceFormStore', () => {
  it('asks for nothing when the form adds a new place', () => {
    const { store, asked } = createStore();

    store.load(null);

    expect(asked).toEqual([]);
    expect(store.editedPlace()).toBeNull();
    expect(store.isReady()).toBe(true);
  });

  it('loads the place the form edits', () => {
    const { store, asked } = createStore();

    store.load('place-7');

    expect(asked).toEqual(['place-7']);
    expect(store.editedPlace()?.id).toBe('place-7');
    expect(store.isReady()).toBe(true);
  });

  it('keeps the load error and tries again on retry', () => {
    let calls = 0;
    const { store } = createStore({
      getPlace: (id) =>
        ++calls === 1
          ? throwError(() => new Error('تعذر تحميل المكان'))
          : of(createPlaceDetail({ id })),
    });

    store.load('place-7');
    expect(store.error()).toBe('تعذر تحميل المكان');
    expect(store.isReady()).toBe(false);

    store.retry();
    expect(store.error()).toBeNull();
    expect(store.editedPlace()?.id).toBe('place-7');
  });

  it('reads only the place again after a save, keeping the choices it has', () => {
    let choiceReads = 0;
    const { store, asked } = createStore({
      getPlaceFormChoices: () => {
        choiceReads += 1;
        return of(PLACE_FORM_CHOICES_FIXTURE);
      },
    });
    store.load('place-7');

    store.reloadPlace('place-7');

    expect(asked).toEqual(['place-7', 'place-7']);
    expect(choiceReads).toBe(1);
    expect(store.choices()).toEqual(PLACE_FORM_CHOICES_FIXTURE);
    expect(store.isReady()).toBe(true);
  });

  it('loads the form choices with the place', () => {
    const { store } = createStore();

    store.load(null);

    expect(store.choices()).toEqual(PLACE_FORM_CHOICES_FIXTURE);
  });

  it('saves the form with the choices it loaded and answers with the saved id', async () => {
    const saved: unknown[][] = [];
    const { store } = createStore({
      savePlace: (...args) => {
        saved.push(args);
        return of('52');
      },
    });
    store.load(null);
    const request = buildPlaceSaveRequest();

    const savedId = await store.save('52', request);

    expect(savedId).toBe('52');
    expect(saved).toEqual([['52', request, PLACE_FORM_CHOICES_FIXTURE]]);
    expect(store.isSaving()).toBe(false);
  });

  it('keeps the save error to show it, and answers null', async () => {
    const { store } = createStore({
      savePlace: () => throwError(() => new Error('تعذر الحفظ')),
    });
    store.load(null);

    expect(await store.save(null, buildPlaceSaveRequest())).toBeNull();
    expect(store.saveError()).toBe('تعذر الحفظ');

    store.clearSaveError();
    expect(store.saveError()).toBeNull();
  });
});
