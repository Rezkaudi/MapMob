import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';
import { SocialPlatformRepository } from './social-platform.repository';
import { toSocialPlatformKey } from './social-platform-key';
import { SOCIAL_PLATFORM_SEED } from './social-platform-mock-seed';

/** ⚠ Temporary: keeps the list in memory until the server has social platforms. */
@Injectable()
export class SocialPlatformMockRepository implements SocialPlatformRepository {
  private platforms: readonly SocialPlatform[] = SOCIAL_PLATFORM_SEED;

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
