import { Observable } from 'rxjs';
import { ListQuery } from '../../../shared/models/list-query';
import { DeliveryCompanyChoices } from '../models/delivery-company-choices';
import { DeliveryPlatformDraft } from '../models/delivery-platform-draft';
import { DeliveryPlatformEntry } from '../models/delivery-platform-entry';
import { DeliveryPlatformPage } from '../models/delivery-platform-page';
import { DeliveryPlatformStatus } from '../models/delivery-platform-status';
import { DeliveryPlatformSummary } from '../models/delivery-platform-summary';
import { LinkedStore } from '../models/linked-store';
import { LinkedStoreFilter } from '../models/linked-store-filter';

export abstract class DeliveryPlatformRepository {
  /** Whether a platform's web address is saved, so the form asks for it. */
  abstract getPlatforms(query: ListQuery): Observable<DeliveryPlatformPage>;
  abstract getSummary(): Observable<DeliveryPlatformSummary>;
  abstract getDeliveryCompanies(): Observable<DeliveryCompanyChoices>;
  abstract createPlatform(draft: DeliveryPlatformDraft): Observable<DeliveryPlatformEntry>;
  abstract updatePlatform(
    id: string,
    draft: DeliveryPlatformDraft,
  ): Observable<DeliveryPlatformEntry>;
  abstract setPlatformStatus(
    id: string,
    status: DeliveryPlatformStatus,
  ): Observable<DeliveryPlatformEntry>;
  abstract deletePlatform(id: string): Observable<void>;
  abstract getLinkedStores(
    id: string,
    filter: LinkedStoreFilter,
  ): Observable<readonly LinkedStore[]>;
}
