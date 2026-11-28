import { firstValueFrom } from 'rxjs';
import { buildSocialPlatformDraft } from '../testing/social-platform-fixture';
import { SocialPlatformMockRepository } from './social-platform-mock.repository';

describe('SocialPlatformMockRepository', () => {
  beforeEach(() => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:tiktok-icon');
  });

  afterEach(() => vi.restoreAllMocks());

  it('starts with the four platforms the design draws', async () => {
    const platforms = await firstValueFrom(new SocialPlatformMockRepository().getPlatforms());

    expect(platforms.map((platform) => platform.key)).toEqual([
      'instagram',
      'facebook',
      'whatsapp',
      'telegram',
    ]);
    expect(platforms[0]).toEqual({
      key: 'instagram',
      name: 'إنستغرام',
      englishName: 'Instagram',
      iconUrl: 'assets/social-icons/instagram.svg',
    });
  });

  it('adds a new platform to the end of the list, keyed by its English name', async () => {
    const repository = new SocialPlatformMockRepository();

    const created = await firstValueFrom(repository.createPlatform(buildSocialPlatformDraft()));
    const platforms = await firstValueFrom(repository.getPlatforms());

    expect(created).toEqual({
      key: 'tiktok',
      name: 'تيك توك',
      englishName: 'TikTok',
      iconUrl: 'blob:tiktok-icon',
    });
    expect(platforms.at(-1)).toEqual(created);
  });

  it('gives a platform with no English name its own key', async () => {
    const repository = new SocialPlatformMockRepository();

    const created = await firstValueFrom(
      repository.createPlatform(buildSocialPlatformDraft({ englishName: '' })),
    );

    expect(created.key).toBe('platform-5');
  });
});
