import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { StoreProfile } from '../models/store-profile';
import { StoreProfileUpdate } from '../models/store-profile-update';
import { LiveOwnerDeliveryPlatform } from './live-owner-delivery-platform';
import { LiveOwnerStore } from './live-owner-store';
import { toStoreProfileFormData } from './store-profile-form-data';
import { StoreProfileRepository } from './store-profile.repository';
import { toStoreProfile } from './to-store-profile';
import { withEveryDeliveryPlatform } from './with-every-delivery-platform';

@Injectable()
export class StoreProfileHttpRepository implements StoreProfileRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);
  private readonly storeUrl = `${this.apiBaseUrl}/owner/store`;
  private readonly platformsUrl = `${this.apiBaseUrl}/owner/delivery-platforms`;

  getProfile(): Observable<StoreProfile> {
    return forkJoin({
      store: this.httpClient.get<LiveEnvelope<LiveOwnerStore>>(this.storeUrl),
      platforms: this.readPlatforms(),
    }).pipe(map(({ store, platforms }) => this.toProfile(store.data, platforms)));
  }

  saveProfile(update: StoreProfileUpdate): Observable<StoreProfile> {
    return this.httpClient
      .post<LiveEnvelope<LiveOwnerStore>>(this.storeUrl, toStoreProfileFormData(update))
      .pipe(
        switchMap(({ data }) =>
          this.readPlatforms().pipe(map((platforms) => this.toProfile(data, platforms))),
        ),
      );
  }

  private readPlatforms(): Observable<readonly LiveOwnerDeliveryPlatform[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveOwnerDeliveryPlatform[]>>(this.platformsUrl)
      .pipe(map(({ data }) => data));
  }

  private toProfile(
    store: LiveOwnerStore,
    platforms: readonly LiveOwnerDeliveryPlatform[],
  ): StoreProfile {
    const profile = toStoreProfile(store);
    return {
      ...profile,
      deliveryLinks: withEveryDeliveryPlatform(profile.deliveryLinks, platforms),
    };
  }
}
