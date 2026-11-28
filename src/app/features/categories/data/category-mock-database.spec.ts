import { buildCategory } from '../testing/category-fixture';
import { CategoryMockDatabase } from './category-mock-database';

const RESTAURANTS = buildCategory({ id: 'm1', name: 'مطاعم' });
const CAFES = buildCategory({ id: 'm2', name: 'مقاهي', icon: 'coffee', color: '#0583EC' });
const SEAFOOD = buildCategory({
  id: 's1',
  name: 'مطاعم بحرية',
  englishName: '',
  kind: 'sub',
  parentId: 'm1',
  parentName: 'مطاعم',
  placeCount: 12,
});

function createDatabase(): CategoryMockDatabase {
  return new CategoryMockDatabase([RESTAURANTS, CAFES, SEAFOOD]);
}

describe('CategoryMockDatabase', () => {
  it('lists every category and only the main ones for the parent pickers', () => {
    const database = createDatabase();

    expect(database.list()).toEqual([RESTAURANTS, CAFES, SEAFOOD]);
    expect(database.listMain()).toEqual([
      { id: 'm1', name: 'مطاعم' },
      { id: 'm2', name: 'مقاهي' },
    ]);
  });

  it('adds a new, active, empty sub category at the top with its parent name', () => {
    const database = createDatabase();

    const added = database.add({
      name: 'مخابز',
      englishName: '',
      kind: 'sub',
      parentId: 'm2',
      icon: 'store',
      color: '#0583EC',
    });

    expect(added).toMatchObject({
      name: 'مخابز',
      englishName: '',
      kind: 'sub',
      parentId: 'm2',
      parentName: 'مقاهي',
      icon: 'store',
      color: '#0583EC',
      placeCount: 0,
      status: 'active',
    });
    expect(database.list()[0]).toEqual(added);
  });

  it('drops the parent of a main category', () => {
    const added = createDatabase().add({
      name: 'فنادق',
      englishName: '',
      kind: 'main',
      parentId: 'm1',
      icon: 'store',
      color: '#0583EC',
    });

    expect(added.parentId).toBeNull();
    expect(added.parentName).toBeNull();
  });

  it('refuses a sub category without a known main category', () => {
    expect(() =>
      createDatabase().add({
        name: 'مخابز',
        englishName: '',
        kind: 'sub',
        parentId: 'nope',
        icon: 'store',
        color: '#0583EC',
      }),
    ).toThrowError('اختر التصنيف الرئيسي التابع له');
  });

  it('edits a category and keeps its counts and status', () => {
    const database = createDatabase();

    const updated = database.update('s1', {
      name: 'أسماك',
      englishName: '',
      kind: 'sub',
      parentId: 'm2',
      icon: 'coffee',
      color: '#0583EC',
    });

    expect(updated).toMatchObject({ name: 'أسماك', parentName: 'مقاهي', placeCount: 12 });
    expect(database.list()[2]).toEqual(updated);
  });

  it('renames the parent shown on sub categories when a main category is renamed', () => {
    const database = createDatabase();

    database.update('m1', {
      name: 'مطاعم فاخرة',
      englishName: '',
      kind: 'main',
      parentId: null,
      icon: 'utensils-crossed',
      color: '#0583EC',
    });

    expect(database.list()[2].parentName).toBe('مطاعم فاخرة');
  });

  it('changes a status', () => {
    expect(createDatabase().setStatus('m2', 'suspended').status).toBe('suspended');
  });

  it('deletes a main category together with its sub categories', () => {
    const database = createDatabase();

    database.remove('m1');

    expect(database.list()).toEqual([CAFES]);
  });

  it('fails on an unknown id', () => {
    expect(() => createDatabase().setStatus('nope', 'active')).toThrowError();
  });
});
