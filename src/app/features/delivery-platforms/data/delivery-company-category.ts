import { LiveOptionalText } from '../../../shared/data/arabic-text-of';
import { LiveDeliveryCategory } from './live-delivery-category';

/** "شركات توصيل", "شركة توصيل", "خدمات التوصيل" or "Delivery companies" all count. */
const DELIVERY_WORDS = ['توصيل', 'delivery'];

function namesOf(text: LiveOptionalText | undefined): readonly string[] {
  if (!text || Array.isArray(text)) {
    return [];
  }
  const { ar, en } = text as { ar?: string; en?: string };
  return [ar ?? '', en ?? ''];
}

export function isDeliveryCompanyCategory(category: LiveDeliveryCategory): boolean {
  const names = [category.name, ...namesOf(category.translations?.name)].map((name) =>
    name.toLowerCase(),
  );
  return names.some((name) => DELIVERY_WORDS.some((word) => name.includes(word)));
}
