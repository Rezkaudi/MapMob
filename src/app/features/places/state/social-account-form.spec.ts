import { FormArray } from '@angular/forms';
import {
  SocialAccountFormGroup,
  createSocialAccountGroup,
  createSocialLinkGroup,
  readFilledSocialAccounts,
  resetSocialAccounts,
} from './social-account-form';

describe('social account form', () => {
  it('starts a new link as a page with no address', () => {
    expect(createSocialLinkGroup().getRawValue()).toEqual({ type: 'page', url: '' });
  });

  it('holds one platform with its links', () => {
    const group = createSocialAccountGroup({
      platformKey: 'instagram',
      links: [{ type: 'story', url: 'https://instagram.com/stories/a' }],
    });

    expect(group.getRawValue()).toEqual({
      platformKey: 'instagram',
      links: [{ type: 'story', url: 'https://instagram.com/stories/a' }],
    });
  });

  it('replaces every card with the saved accounts', () => {
    const accounts = new FormArray<SocialAccountFormGroup>([
      createSocialAccountGroup({ platformKey: 'telegram', links: [] }),
    ]);

    resetSocialAccounts(accounts, [
      { platformKey: 'facebook', links: [{ type: 'page', url: 'https://facebook.com/a' }] },
      { platformKey: 'whatsapp', links: [] },
    ]);

    expect(accounts.getRawValue().map((account) => account.platformKey)).toEqual([
      'facebook',
      'whatsapp',
    ]);
  });

  it('keeps only the typed links, and only the accounts that still have one', () => {
    expect(
      readFilledSocialAccounts([
        {
          platformKey: 'instagram',
          links: [
            { type: 'page', url: ' https://instagram.com/a ' },
            { type: 'story', url: '   ' },
          ],
        },
        { platformKey: 'facebook', links: [{ type: 'page', url: '' }] },
      ]),
    ).toEqual([
      { platformKey: 'instagram', links: [{ type: 'page', url: 'https://instagram.com/a' }] },
    ]);
  });
});
