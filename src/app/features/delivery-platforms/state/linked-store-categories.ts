import { SelectOption } from '../../../shared/ui/select-field/select-option';
import { LinkedStore } from '../models/linked-store';

export function listStoreCategories(stores: readonly LinkedStore[]): readonly SelectOption[] {
  const namesById = new Map(stores.map((store) => [store.category.id, store.category.name]));
  return [...namesById]
    .map(([value, label]) => ({ value, label }))
    .sort((left, right) => left.label.localeCompare(right.label, 'ar'));
}
