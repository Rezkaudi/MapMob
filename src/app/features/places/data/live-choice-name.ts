import { LiveTranslatedText } from '../../../shared/data/in-both-languages';

/** Older replies name a choice in one language; newer ones send both. */
export type LiveChoiceName = string | Partial<LiveTranslatedText>;

export function readChoiceName(name: LiveChoiceName): string {
  if (typeof name === 'string') {
    return name;
  }
  return name.ar || name.en || '';
}
