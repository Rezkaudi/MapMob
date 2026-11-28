import { LiveTranslations } from '../../../shared/data/live-translations';

/** A row of `/admin/content/faq`: one language, the one the request asked for. */
export interface LiveFaqQuestion {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  /** Not sent yet: the question and answer in both languages. */
  readonly translations?: LiveTranslations | null;
}
