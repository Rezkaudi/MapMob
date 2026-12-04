import { DeliveryCompany } from './delivery-company';

/** What "اختيار الشركة" offers: the companies not yet used by a platform. */
export interface DeliveryCompanyChoices {
  /** No category about delivery exists yet, so the admin must create it first. */
  readonly isCategoryMissing: boolean;
  readonly companies: readonly DeliveryCompany[];
}
