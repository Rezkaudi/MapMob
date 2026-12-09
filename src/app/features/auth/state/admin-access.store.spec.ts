import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AdminAccess } from '../models/admin-access';
import { AdminAccessRepository } from '../data/admin-access.repository';
import { AdminAccessStore } from './admin-access.store';

const PLACES_ONLY: AdminAccess = { isFullAccess: false, permissions: ['places.view'] };

function createStore(getAdminAccess: AdminAccessRepository['getAdminAccess']) {
  TestBed.configureTestingModule({
    providers: [AdminAccessStore, { provide: AdminAccessRepository, useValue: { getAdminAccess } }],
  });
  return TestBed.inject(AdminAccessStore);
}

describe('AdminAccessStore', () => {
  it('starts with no known access', () => {
    const store = createStore(() => of(PLACES_ONLY));

    expect(store.access()).toBeNull();
  });

  it('keeps the access the server sends', () => {
    const store = createStore(() => of(PLACES_ONLY));

    store.loadAccess();

    expect(store.access()).toEqual(PLACES_ONLY);
  });

  it('stays unknown when the server refuses, so nothing is hidden by mistake', () => {
    const store = createStore(() => throwError(() => new Error('403')));

    store.loadAccess();

    expect(store.access()).toBeNull();
  });
});
