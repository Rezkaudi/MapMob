import { toPlaceSocialAccounts } from './live-place-social-accounts';

const NO_CONTACT = {
  whatsapp: null,
  facebook: null,
  instagram: null,
  telegram: null,
};

describe('toPlaceSocialAccounts', () => {
  it('groups the saved links by platform, keeping the order they came in', () => {
    expect(
      toPlaceSocialAccounts(
        [
          { platform: 'instagram', type: 'page', url: 'https://instagram.com/a', sortOrder: 0 },
          { platform: 'facebook', type: 'post', url: 'https://facebook.com/a/1', sortOrder: 1 },
          { platform: 'instagram', type: 'story', url: 'https://instagram.com/s', sortOrder: 2 },
        ],
        NO_CONTACT,
      ),
    ).toEqual([
      {
        platformKey: 'instagram',
        links: [
          { type: 'page', url: 'https://instagram.com/a' },
          { type: 'story', url: 'https://instagram.com/s' },
        ],
      },
      { platformKey: 'facebook', links: [{ type: 'post', url: 'https://facebook.com/a/1' }] },
    ]);
  });

  it('orders the links by sortOrder and reads an unknown type as a page', () => {
    expect(
      toPlaceSocialAccounts(
        [
          { platform: 'telegram', type: 'reel', url: 'https://t.me/b', sortOrder: 5 },
          { platform: 'telegram', url: 'https://t.me/a', sortOrder: 1 },
        ],
        NO_CONTACT,
      ),
    ).toEqual([
      {
        platformKey: 'telegram',
        links: [
          { type: 'page', url: 'https://t.me/a' },
          { type: 'page', url: 'https://t.me/b' },
        ],
      },
    ]);
  });

  it('builds the cards from the single contact fields when the server sends no links', () => {
    expect(
      toPlaceSocialAccounts(undefined, {
        whatsapp: '0931234567',
        facebook: 'https://facebook.com/a',
        instagram: '',
        telegram: null,
      }),
    ).toEqual([
      { platformKey: 'whatsapp', links: [{ type: 'page', url: 'https://wa.me/0931234567' }] },
      { platformKey: 'facebook', links: [{ type: 'page', url: 'https://facebook.com/a' }] },
    ]);
  });

  it('builds them from the contact fields when the link list is empty too', () => {
    expect(
      toPlaceSocialAccounts([], { ...NO_CONTACT, telegram: 'https://t.me/a' }),
    ).toEqual([{ platformKey: 'telegram', links: [{ type: 'page', url: 'https://t.me/a' }] }]);
  });
});
