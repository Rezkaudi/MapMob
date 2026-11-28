import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { buildSocialPlatformDraft } from '../testing/social-platform-fixture';
import { LiveSocialPlatform } from './live-social-platform';
import { SocialPlatformHttpRepository } from './social-platform-http.repository';

const PLATFORMS_URL = 'https://api.test/admin/social-platforms';

const LIVE_TIKTOK: LiveSocialPlatform = {
  id: 7,
  key: 'tiktok',
  name: 'تيك توك',
  englishName: 'TikTok',
  iconUrl: 'https://cdn.test/tiktok.png',
};

describe('SocialPlatformHttpRepository', () => {
  let repository: SocialPlatformHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SocialPlatformHttpRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://api.test' },
      ],
    });
    repository = TestBed.inject(SocialPlatformHttpRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('reads every platform from the server list', async () => {
    const response = firstValueFrom(repository.getPlatforms());

    const request = http.expectOne(PLATFORMS_URL);
    expect(request.request.method).toBe('GET');
    request.flush({ data: [LIVE_TIKTOK, { ...LIVE_TIKTOK, key: 'x', englishName: null }] });

    expect(await response).toEqual([
      {
        key: 'tiktok',
        name: 'تيك توك',
        englishName: 'TikTok',
        iconUrl: 'https://cdn.test/tiktok.png',
      },
      { key: 'x', name: 'تيك توك', englishName: '', iconUrl: 'https://cdn.test/tiktok.png' },
    ]);
  });

  it('sends the icon and both names, but not the account link, when adding a platform', async () => {
    const draft = buildSocialPlatformDraft();
    const response = firstValueFrom(repository.createPlatform(draft));

    const request = http.expectOne(PLATFORMS_URL);
    expect(request.request.method).toBe('POST');
    const body = request.request.body as FormData;
    expect(body.get('name[ar]')).toBe('تيك توك');
    expect(body.get('name[en]')).toBe('TikTok');
    expect(body.get('icon')).toBe(draft.iconFile);
    expect(body.has('accountUrl')).toBe(false);
    request.flush({ data: LIVE_TIKTOK });

    expect((await response).key).toBe('tiktok');
  });

  it('leaves the English name out when none was typed', async () => {
    const response = firstValueFrom(
      repository.createPlatform(buildSocialPlatformDraft({ englishName: ' ' })),
    );

    const request = http.expectOne(PLATFORMS_URL);
    expect((request.request.body as FormData).has('name[en]')).toBe(false);
    request.flush({ data: LIVE_TIKTOK });
    await response;
  });
});
