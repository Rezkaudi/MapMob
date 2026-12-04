import { DeliveryCompany } from '../models/delivery-company';
import { LiveDeliveryCompanyRow } from './live-delivery-company';

export function toDeliveryCompany(row: LiveDeliveryCompanyRow): DeliveryCompany {
  return { id: String(row.id), name: row.name, logoUrl: row.logoUrl ?? null };
}
