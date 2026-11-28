/** The title box of each language: its label, id, missing-text message and direction. */
export interface PageTitleLanguage {
  readonly label: string;
  readonly fieldId: string;
  readonly missingMessage: string;
  readonly isLeftToRight: boolean;
}

export type PageTitleLanguageKey = 'ar' | 'en';

export const PAGE_TITLE_LANGUAGES: Readonly<Record<PageTitleLanguageKey, PageTitleLanguage>> = {
  ar: {
    label: 'عنوان الصفحة بالعربي',
    fieldId: 'page-title',
    missingMessage: 'اكتب عنوان الصفحة',
    isLeftToRight: false,
  },
  en: {
    label: 'عنوان الصفحة بالانكليزي',
    fieldId: 'page-english-title',
    missingMessage: 'اكتب عنوان الصفحة بالانكليزي',
    isLeftToRight: true,
  },
};
