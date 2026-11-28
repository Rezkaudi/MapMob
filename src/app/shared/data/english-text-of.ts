import { LiveOptionalText } from './arabic-text-of';

/** The saved English words; empty when there are none or they only repeat the Arabic ones. */
export function englishTextOf(text: LiveOptionalText | undefined): string {
  if (!text || Array.isArray(text)) {
    return '';
  }
  const { ar, en } = text as { ar?: string; en?: string };
  if (!en || en === ar) {
    return '';
  }
  return en;
}
