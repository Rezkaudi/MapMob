import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';
import { LiveSocialPlatform } from './live-social-platform';
import { toLiveSocialPlatformForm, toSocialPlatform } from './live-social-platform-mapping';
import { SocialPlatformRepository } from './social-platform.repository';

@Injectable()
export class SocialPlatformHttpRepository implements SocialPlatformRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly platformsUrl = `${inject(API_BASE_URL)}/admin/social-platforms`;

  getPlatforms(): Observable<readonly SocialPlatform[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveSocialPlatform[]>>(this.platformsUrl)
      .pipe(map(({ data }) => data.map(toSocialPlatform)));
  }

  createPlatform(draft: SocialPlatformDraft): Observable<SocialPlatform> {
    return this.httpClient
      .post<LiveEnvelope<LiveSocialPlatform>>(this.platformsUrl, toLiveSocialPlatformForm(draft))
      .pipe(map(({ data }) => toSocialPlatform(data)));
  }
}
