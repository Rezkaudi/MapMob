/** A JSON text in both languages; English is left out when empty, so a save never wipes the saved one. */
export interface TranslatedText {
  readonly ar: string;
  readonly en?: string;
}

export function toTranslatedText(arabic: string, english: string): TranslatedText {
  const typedEnglish = english.trim();
  return typedEnglish ? { ar: arabic, en: typedEnglish } : { ar: arabic };
}
