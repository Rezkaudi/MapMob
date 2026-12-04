import { LiveTranslations } from '../../../shared/data/live-translations';

/** The parts of `/admin/stores/{id}` a new platform copies. */
export interface LiveDeliveryCompanyDetail {
  readonly id: string;
  readonly name: string;
  readonly translations?: LiveTranslations | null;
  readonly logoUrl?: string | null;
  readonly contact?: { readonly website?: string | null } | null;
}
