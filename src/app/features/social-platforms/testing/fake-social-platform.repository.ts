import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';
import { SocialPlatformRepository } from '../data/social-platform.repository';
import { toSocialPlatformKey } from '../data/social-platform-key';
import { SOCIAL_PLATFORM_SAMPLES } from './social-platform-samples';

/** Keeps the list in memory so tests can add a platform without the server. */
@Injectable()
export class FakeSocialPlatformRepository implements SocialPlatformRepository {
  private platforms: readonly SocialPlatform[] = SOCIAL_PLATFORM_SAMPLES;

  getPlatforms(): Observable<readonly SocialPlatform[]> {
    return of(this.platforms);
  }

  createPlatform(draft: SocialPlatformDraft): Observable<SocialPlatform> {
    const platform: SocialPlatform = {
      key: toSocialPlatformKey(draft.englishName, this.platforms.length + 1),
      name: draft.name.trim(),
      englishName: draft.englishName.trim(),
      iconUrl: URL.createObjectURL(draft.iconFile),
    };
    this.platforms = [...this.platforms, platform];
    return of(platform);
  }
}
