import { LiveOptionalText } from './arabic-text-of';

/** Each typed text in both languages, keyed by field, as the server sends it for categories. */
export type LiveTranslations = Readonly<Record<string, LiveOptionalText | undefined>>;
