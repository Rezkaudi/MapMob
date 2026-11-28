import { LiveTranslations } from '../../../shared/data/live-translations';

export interface LiveCity {
  readonly id: number;
  readonly region_id: number;
  readonly name: string;
  /** Not sent yet: the name in both languages. */
  readonly translations?: LiveTranslations | null;
  readonly is_active: boolean;
  readonly stores_count?: number;
  readonly updated_at: string;
}
