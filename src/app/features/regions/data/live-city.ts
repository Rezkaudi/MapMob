import { LiveTranslatedText } from '../../../shared/data/in-both-languages';

export interface LiveCity {
  readonly id: number;
  readonly region_id: number;
  readonly name: LiveTranslatedText;
  readonly is_active: boolean;
  readonly stores_count?: number;
  readonly updated_at: string;
}
