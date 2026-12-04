import { arabicTextOf } from '../../../shared/data/arabic-text-of';
import { englishTextOf } from '../../../shared/data/english-text-of';
import { DeliveryCompany } from '../models/delivery-company';
import { DeliveryCompanyDetail } from '../models/delivery-company-detail';
import { LiveDeliveryCompanyRow } from './live-delivery-company';
import { LiveDeliveryCompanyDetail } from './live-delivery-company-detail';

export function toDeliveryCompany(row: LiveDeliveryCompanyRow): DeliveryCompany {
  return { id: String(row.id), name: row.name, logoUrl: row.logoUrl ?? null };
}

/** A place kept in one language gives that name to both, as the server needs both. */
export function toDeliveryCompanyDetail(live: LiveDeliveryCompanyDetail): DeliveryCompanyDetail {
  const names = live.translations?.['name'];
  return {
    id: String(live.id),
    name: arabicTextOf(names) ?? live.name,
    englishName: englishTextOf(names) || live.name,
    logoUrl: live.logoUrl ?? null,
    websiteUrl: live.contact?.website ?? null,
  };
}
