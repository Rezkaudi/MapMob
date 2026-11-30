import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { LIVE_MAX_PAGE_SIZE } from '../../../core/http/live-max-page-size';
import { LiveMetaPage, readAllMetaPages } from '../../../core/http/read-all-meta-pages';
import { LiveProductRow } from './live-product-row';

/** Every page of one store's products, keeping only that store's rows even if the filter were ignored. */
export function readStoreProductRows(
  httpClient: HttpClient,
  productsUrl: string,
  storeId: string,
): Observable<readonly LiveProductRow[]> {
  return readAllMetaPages((page) =>
    httpClient.get<LiveMetaPage<LiveProductRow>>(productsUrl, {
      params: { store_id: storeId, page, per_page: LIVE_MAX_PAGE_SIZE },
    }),
  ).pipe(map((rows) => rows.filter((row) => String(row.store_id) === storeId)));
}
