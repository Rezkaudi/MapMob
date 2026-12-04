import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EMPTY, Observable, catchError, expand, forkJoin, map, of, reduce, switchMap } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { toLiveFilterParams } from '../../../core/http/live-filter-params';
import { toLiveSort } from '../../../core/http/live-list-sort';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { LIVE_MAX_PAGE_SIZE } from '../../../core/http/live-max-page-size';
import { LivePage, toPagedResult } from '../../../core/http/live-page';
import { withPageNumber } from '../../../core/http/live-page-number-params';
import { LiveMetaPage, readAllMetaPages } from '../../../core/http/read-all-meta-pages';
import { LiveDeliveryPlatform } from '../../../shared/data/live-delivery-platform';
import { LiveStoreDeliveryLink } from '../../../shared/data/live-store-delivery-link';
import { ListQuery } from '../../../shared/models/list-query';
import { DeliveryCompany } from '../models/delivery-company';
import { DeliveryCompanyChoices } from '../models/delivery-company-choices';
import { DeliveryPlatformDraft } from '../models/delivery-platform-draft';
import { DeliveryPlatformEntry } from '../models/delivery-platform-entry';
import { DeliveryPlatformPage } from '../models/delivery-platform-page';
import { DeliveryPlatformStatus } from '../models/delivery-platform-status';
import { DeliveryPlatformSummary } from '../models/delivery-platform-summary';
import { LinkedStore } from '../models/linked-store';
import { LinkedStoreFilter } from '../models/linked-store-filter';
import {
  toDeliveryPlatformEntry,
  toDeliveryPlatformSummary,
  toEditedDeliveryPlatformForm,
  toLinkedStore,
  toNewDeliveryPlatformForm,
} from './live-delivery-platform-mapping';
import { isDeliveryCompanyCategory } from './delivery-company-category';
import { LiveDeliveryCategory } from './live-delivery-category';
import { LiveDeliveryCompanyRow } from './live-delivery-company';
import { LiveDeliveryCompanyDetail } from './live-delivery-company-detail';
import { toDeliveryCompany, toDeliveryCompanyDetail } from './live-delivery-company-mapping';
import { usedCompanyIds } from './used-company-ids';
import { LiveDeliveryPlatformSummary } from './live-delivery-platform-summary';
import { LiveLinkedStore } from './live-linked-store';
import { DeliveryPlatformRepository } from './delivery-platform.repository';

interface LiveLinkedStoreRow {
  readonly id: number | string;
}

interface LiveStoreRowsPage {
  readonly items: readonly LiveDeliveryCompanyRow[];
  readonly totalCount: number;
}

const FIRST_PAGE = 1;
/** The server reads an empty parent id as "main categories only". */
const MAIN_CATEGORY_PARENT_ID = '';
const LOGO_FILE_NAME = 'logo';

@Injectable()
export class DeliveryPlatformHttpRepository implements DeliveryPlatformRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly adminUrl = `${inject(API_BASE_URL)}/admin`;
  private readonly platformsUrl = `${this.adminUrl}/deliveryplatforms`;

  getPlatforms(query: ListQuery): Observable<DeliveryPlatformPage> {
    const filters = toLiveFilterParams({ search: query.search, sort_by: toLiveSort(query.sort) });
    return this.httpClient
      .get<LivePage<LiveDeliveryPlatform>>(this.platformsUrl, {
        params: withPageNumber(filters, query),
      })
      .pipe(map((page) => toPagedResult(page, toDeliveryPlatformEntry)));
  }

  getSummary(): Observable<DeliveryPlatformSummary> {
    return this.httpClient
      .get<LiveEnvelope<LiveDeliveryPlatformSummary>>(`${this.platformsUrl}/summary`)
      .pipe(map(({ data }) => toDeliveryPlatformSummary(data)));
  }

  /** The places of every category about delivery, less the companies a platform already uses. */
  getDeliveryCompanies(): Observable<DeliveryCompanyChoices> {
    return forkJoin({
      categories: this.readMainCategories(),
      platforms: this.readEveryPlatform(),
    }).pipe(
      switchMap(({ categories, platforms }) => {
        const deliveryCategories = categories.filter(isDeliveryCompanyCategory);
        if (deliveryCategories.length === 0) {
          return of<DeliveryCompanyChoices>({ isCategoryMissing: true, companies: [] });
        }
        const used = usedCompanyIds(platforms);
        return forkJoin(deliveryCategories.map((category) => this.readCompanies(category.id))).pipe(
          map((lists) => ({
            isCategoryMissing: false,
            companies: lists.flat().filter((company) => !used.has(company.id)),
          })),
        );
      }),
    );
  }

  createPlatform(draft: DeliveryPlatformDraft): Observable<DeliveryPlatformEntry> {
    return this.httpClient
      .get<LiveEnvelope<LiveDeliveryCompanyDetail>>(`${this.adminUrl}/stores/${draft.companyId}`)
      .pipe(
        map(({ data }) => toDeliveryCompanyDetail(data)),
        switchMap((company) =>
          this.readLogoFile(company.logoUrl).pipe(
            switchMap((logo) =>
              this.httpClient.post<LiveEnvelope<LiveDeliveryPlatform>>(
                this.platformsUrl,
                toNewDeliveryPlatformForm(draft, company, logo),
              ),
            ),
          ),
        ),
        map(({ data }) => toDeliveryPlatformEntry(data)),
      );
  }

  updatePlatform(id: string, draft: DeliveryPlatformDraft): Observable<DeliveryPlatformEntry> {
    return this.readPlatform(id).pipe(
      switchMap((saved) =>
        this.httpClient.post<LiveEnvelope<LiveDeliveryPlatform>>(
          `${this.platformsUrl}/${id}`,
          toEditedDeliveryPlatformForm(draft, saved),
        ),
      ),
      map(({ data }) => toDeliveryPlatformEntry(data)),
    );
  }

  /** The server's status route flips the switch whatever it is sent, so it is called only on a change. */
  setPlatformStatus(id: string, status: DeliveryPlatformStatus): Observable<DeliveryPlatformEntry> {
    return this.readPlatform(id).pipe(
      switchMap((saved) =>
        saved.status === status
          ? of(saved)
          : this.httpClient
              .patch<LiveEnvelope<LiveDeliveryPlatform>>(`${this.platformsUrl}/${id}/status`, {})
              .pipe(map(({ data }) => toDeliveryPlatformEntry(data))),
      ),
    );
  }

  deletePlatform(id: string): Observable<void> {
    return this.httpClient.delete(`${this.platformsUrl}/${id}`).pipe(map(() => undefined));
  }

  /** The dialog has no pages, so it reads them all; each store's own page and links fill the row. */
  getLinkedStores(id: string, filter: LinkedStoreFilter): Observable<readonly LinkedStore[]> {
    const filters = toLiveFilterParams({
      search: filter.search.trim(),
      category_id: filter.categoryId,
    });
    return readAllMetaPages((page) =>
      this.httpClient.get<LiveMetaPage<LiveLinkedStoreRow>>(`${this.platformsUrl}/${id}/stores`, {
        params: filters.set('page', page),
      }),
    ).pipe(
      switchMap((rows) =>
        rows.length
          ? forkJoin(rows.map((row) => this.readLinkedStore(String(row.id), id)))
          : of([]),
      ),
      map((stores) => stores.filter((store) => store !== null)),
    );
  }

  private readMainCategories(): Observable<readonly LiveDeliveryCategory[]> {
    return readAllMetaPages((page) =>
      this.httpClient.get<LiveMetaPage<LiveDeliveryCategory>>(`${this.adminUrl}/categories`, {
        params: new HttpParams()
          .set('parent_id', MAIN_CATEGORY_PARENT_ID)
          .set('page', page)
          .set('per_page', LIVE_MAX_PAGE_SIZE),
      }),
    );
  }

  private readEveryPlatform(): Observable<readonly LiveDeliveryPlatform[]> {
    return readAllMetaPages((page) =>
      this.httpClient.get<LiveMetaPage<LiveDeliveryPlatform>>(this.platformsUrl, {
        params: new HttpParams().set('page', page).set('per_page', LIVE_MAX_PAGE_SIZE),
      }),
    );
  }

  /** The stores list pages by `totalCount`, so pages are read until every row is in. */
  private readCompanies(categoryId: number | string): Observable<readonly DeliveryCompany[]> {
    const readPage = (page: number) =>
      this.httpClient
        .get<LiveStoreRowsPage>(`${this.adminUrl}/stores`, {
          params: new HttpParams()
            .set('category_id', categoryId)
            .set('page', page)
            .set('per_page', LIVE_MAX_PAGE_SIZE),
        })
        .pipe(map((rows) => ({ page, rows })));
    return readPage(FIRST_PAGE).pipe(
      expand(({ page, rows }) =>
        page * LIVE_MAX_PAGE_SIZE < rows.totalCount ? readPage(page + 1) : EMPTY,
      ),
      reduce<{ rows: LiveStoreRowsPage }, readonly DeliveryCompany[]>(
        (all, { rows }) => [...all, ...rows.items.map(toDeliveryCompany)],
        [],
      ),
    );
  }

  /** Today's server saves a logo only as an uploaded file; without one the platform is still added. */
  private readLogoFile(logoUrl: string | null): Observable<File | null> {
    if (!logoUrl) {
      return of(null);
    }
    return this.httpClient.get(logoUrl, { responseType: 'blob' }).pipe(
      map((blob) => new File([blob], LOGO_FILE_NAME, { type: blob.type })),
      catchError(() => of(null)),
    );
  }

  private readPlatform(id: string): Observable<DeliveryPlatformEntry> {
    return this.httpClient
      .get<LiveEnvelope<LiveDeliveryPlatform>>(`${this.platformsUrl}/${id}`)
      .pipe(map(({ data }) => toDeliveryPlatformEntry(data)));
  }

  /** `null` when the store no longer links to the platform. */
  private readLinkedStore(storeId: string, platformId: string): Observable<LinkedStore | null> {
    const storeUrl = `${this.adminUrl}/stores/${storeId}`;
    return forkJoin({
      store: this.httpClient.get<LiveEnvelope<LiveLinkedStore>>(storeUrl),
      links: this.httpClient.get<LiveEnvelope<readonly LiveStoreDeliveryLink[]>>(
        `${storeUrl}/delivery-links`,
      ),
    }).pipe(
      map(({ store, links }) => {
        const link = links.data.find(
          (candidate) => String(candidate.deliveryPlatformId) === platformId,
        );
        return link ? toLinkedStore(store.data, link) : null;
      }),
    );
  }
}
