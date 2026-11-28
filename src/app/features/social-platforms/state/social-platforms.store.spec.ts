import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { SocialPlatformRepository } from '../data/social-platform.repository';
import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';
import { buildSocialPlatform, buildSocialPlatformDraft } from '../testing/social-platform-fixture';
import { SocialPlatformsStore } from './social-platforms.store';

const INSTAGRAM = buildSocialPlatform();
const TIKTOK = buildSocialPlatform({ key: 'tiktok', name: 'تيك توك', englishName: 'TikTok' });

class FakeSocialPlatformRepository implements SocialPlatformRepository {
  loadCount = 0;
  platforms$: Observable<readonly SocialPlatform[]> = of([INSTAGRAM]);
  created$: Observable<SocialPlatform> = of(TIKTOK);
  createdDraft: SocialPlatformDraft | null = null;

  getPlatforms(): Observable<readonly SocialPlatform[]> {
    this.loadCount += 1;
    return this.platforms$;
  }

  createPlatform(draft: SocialPlatformDraft): Observable<SocialPlatform> {
    this.createdDraft = draft;
    return this.created$;
  }
}

describe('SocialPlatformsStore', () => {
  let repository: FakeSocialPlatformRepository;
  let store: InstanceType<typeof SocialPlatformsStore>;

  beforeEach(() => {
    repository = new FakeSocialPlatformRepository();
    TestBed.configureTestingModule({
      providers: [{ provide: SocialPlatformRepository, useValue: repository }],
    });
    store = TestBed.inject(SocialPlatformsStore);
  });

  it('loads the list once, however many forms ask for it', () => {
    store.load();
    store.load();

    expect(store.platforms()).toEqual([INSTAGRAM]);
    expect(repository.loadCount).toBe(1);
  });

  it('keeps an empty list when the server cannot answer, and tries again on the next load', () => {
    repository.platforms$ = throwError(() => new Error('down'));
    store.load();
    expect(store.platforms()).toEqual([]);

    repository.platforms$ = of([INSTAGRAM]);
    store.load();
    expect(store.platforms()).toEqual([INSTAGRAM]);
  });

  it('adds the new platform to the list and hands it back', async () => {
    store.load();
    const draft = buildSocialPlatformDraft();

    const created = await store.create(draft);

    expect(repository.createdDraft).toBe(draft);
    expect(created).toEqual(TIKTOK);
    expect(store.platforms()).toEqual([INSTAGRAM, TIKTOK]);
    expect(store.isCreating()).toBe(false);
  });

  it('says why a new platform was not saved', async () => {
    repository.created$ = throwError(() => new Error('الأيقونة كبيرة'));

    const created = await store.create(buildSocialPlatformDraft());

    expect(created).toBeNull();
    expect(store.createError()).toBe('الأيقونة كبيرة');

    store.clearCreateError();
    expect(store.createError()).toBeNull();
  });
});
