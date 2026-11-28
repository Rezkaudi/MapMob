import { Observable } from 'rxjs';
import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';

export abstract class SocialPlatformRepository {
  abstract getPlatforms(): Observable<readonly SocialPlatform[]>;
  abstract createPlatform(draft: SocialPlatformDraft): Observable<SocialPlatform>;
}
