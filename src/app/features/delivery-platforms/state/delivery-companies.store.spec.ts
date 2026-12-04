import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { DeliveryPlatformRepository } from '../data/delivery-platform.repository';
import { DeliveryCompanyChoices } from '../models/delivery-company-choices';
import { DeliveryCompaniesStore } from './delivery-companies.store';

function createStore(answer: () => ReturnType<DeliveryPlatformRepository['getDeliveryCompanies']>) {
  TestBed.configureTestingModule({
    providers: [
      DeliveryCompaniesStore,
      { provide: DeliveryPlatformRepository, useValue: { getDeliveryCompanies: answer } },
    ],
  });
  const store = TestBed.inject(DeliveryCompaniesStore);
  store.load();
  return store;
}

const READY: DeliveryCompanyChoices = {
  isCategoryMissing: false,
  companies: [{ id: '12', name: 'شركة مكوك', logoUrl: null }],
};

describe('DeliveryCompaniesStore', () => {
  it('offers each company as a choice', () => {
    const store = createStore(() => of(READY));

    expect(store.options()).toEqual([{ value: '12', label: 'شركة مكوك' }]);
    expect(store.emptyMessage()).toBeNull();
  });

  it('tells the admin to create the delivery category first', () => {
    const store = createStore(() => of({ isCategoryMissing: true, companies: [] }));

    expect(store.emptyMessage()).toBe(
      'لا يوجد تصنيف لشركات التوصيل. أنشئ تصنيفاً باسم «شركات توصيل» من صفحة التصنيفات أولاً.',
    );
  });

  it('tells the admin to add a company place when none is free', () => {
    const store = createStore(() => of({ isCategoryMissing: false, companies: [] }));

    expect(store.emptyMessage()).toBe(
      'لا توجد شركة توصيل متاحة. أضف مكاناً في تصنيف «شركات توصيل» من صفحة إضافة مكان أولاً.',
    );
  });

  it('keeps the error when the companies cannot be read', () => {
    const store = createStore(() => throwError(() => new Error('تعذر تحميل الشركات')));

    expect(store.error()).toBe('تعذر تحميل الشركات');
    expect(store.options()).toEqual([]);
  });
});
