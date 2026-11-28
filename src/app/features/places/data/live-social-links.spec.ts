import { PlaceSocialAccount } from '../models/place-social-account';
import { appendLiveSocialLinks, toLegacySocialFields } from './live-social-links';

const ACCOUNTS: readonly PlaceSocialAccount[] = [
  {
    platformKey: 'instagram',
    links: [
      { type: 'page', url: 'https://instagram.com/alhayat' },
      { type: 'story', url: 'https://instagram.com/stories/alhayat' },
    ],
  },
  { platformKey: 'whatsapp', links: [{ type: 'page', url: 'https://wa.me/963931234567' }] },
  { platformKey: 'tiktok', links: [{ type: 'post', url: 'https://tiktok.com/@alhayat/1' }] },
];

describe('live social links', () => {
  it('sends one numbered row per link, in the order the cards show them', () => {
    const form = new FormData();

    appendLiveSocialLinks(form, ACCOUNTS);

    expect(form.get('socialLinks[0][platform]')).toBe('instagram');
    expect(form.get('socialLinks[0][type]')).toBe('page');
    expect(form.get('socialLinks[0][url]')).toBe('https://instagram.com/alhayat');
    expect(form.get('socialLinks[0][sortOrder]')).toBe('0');
    expect(form.get('socialLinks[1][type]')).toBe('story');
    expect(form.get('socialLinks[2][platform]')).toBe('whatsapp');
    expect(form.get('socialLinks[3][platform]')).toBe('tiktok');
    expect(form.get('socialLinks[3][sortOrder]')).toBe('3');
    expect(form.has('socialLinks[4][platform]')).toBe(false);
  });

  it('fills the four single contact fields from the first link of each platform', () => {
    expect(toLegacySocialFields(ACCOUNTS)).toEqual({
      whatsapp: '963931234567',
      facebook: '',
      instagram: 'https://instagram.com/alhayat',
      telegram: '',
    });
  });

  it('keeps a WhatsApp number that is not a wa.me link as it was typed', () => {
    expect(
      toLegacySocialFields([
        { platformKey: 'whatsapp', links: [{ type: 'page', url: '0931234567' }] },
      ]).whatsapp,
    ).toBe('0931234567');
  });
});
