import { buildLinkedStore } from '../testing/delivery-platform-fixture';
import { listStoreCategories } from './linked-store-categories';

const CITY = buildLinkedStore({ id: 'place-1', name: 'مطعم المدينة' });
const CORNER = buildLinkedStore({
  id: 'place-2',
  name: 'مقهى الزاوية',
  category: { id: 'category-2', name: 'مقاهي' },
  governorate: { id: 'governorate-3', name: 'اللاذقية' },
  area: null,
});
describe('listStoreCategories', () => {
  it('lists each category once, by name', () => {
    expect(listStoreCategories([CITY, CORNER, CITY])).toEqual([
      { value: 'category-1', label: 'مطاعم' },
      { value: 'category-2', label: 'مقاهي' },
    ]);
  });
});
