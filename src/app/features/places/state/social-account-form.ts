import { FormArray, FormControl, FormGroup } from '@angular/forms';
import {
  DEFAULT_SOCIAL_LINK_TYPE,
  SocialLinkType,
} from '../../social-platforms/models/social-link-type';
import { PlaceSocialAccount } from '../models/place-social-account';
import { PlaceSocialLink } from '../models/place-social-link';

const EMPTY_LINK: PlaceSocialLink = { type: DEFAULT_SOCIAL_LINK_TYPE, url: '' };

export function createSocialLinkGroup(link: PlaceSocialLink = EMPTY_LINK) {
  return new FormGroup({
    type: new FormControl<SocialLinkType>(link.type, { nonNullable: true }),
    url: new FormControl(link.url, { nonNullable: true }),
  });
}

export type SocialLinkFormGroup = ReturnType<typeof createSocialLinkGroup>;

export function createSocialAccountGroup(account: PlaceSocialAccount) {
  return new FormGroup({
    platformKey: new FormControl(account.platformKey, { nonNullable: true }),
    links: new FormArray<SocialLinkFormGroup>(account.links.map(createSocialLinkGroup)),
  });
}

export type SocialAccountFormGroup = ReturnType<typeof createSocialAccountGroup>;

/** Rebuilds the cards, since each saved account can hold a different number of links. */
export function resetSocialAccounts(
  accounts: FormArray<SocialAccountFormGroup>,
  saved: readonly PlaceSocialAccount[],
): void {
  accounts.clear({ emitEvent: false });
  saved.forEach((account) =>
    accounts.push(createSocialAccountGroup(account), { emitEvent: false }),
  );
}

/** Blank links are not saved, and a card left with none is dropped. */
export function readFilledSocialAccounts(
  accounts: readonly PlaceSocialAccount[],
): readonly PlaceSocialAccount[] {
  return accounts
    .map((account) => ({
      platformKey: account.platformKey,
      links: account.links
        .map((link) => ({ type: link.type, url: link.url.trim() }))
        .filter((link) => link.url !== ''),
    }))
    .filter((account) => account.links.length > 0);
}
