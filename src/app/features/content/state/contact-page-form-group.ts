import { FormArray, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ContactPage } from '../models/contact-page';
import { ContactPageDraft } from '../models/contact-page-draft';
import { ContactSocialAccount } from '../models/contact-social-account';
import { contactEmail, phoneNumber, webAddress } from '../../../shared/forms/contact-validators';
import { hasText } from '../../../shared/forms/has-text';

function requiredText(...extraValidators: ValidatorFn[]) {
  return new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, hasText, ...extraValidators],
  });
}

export function createContactSocialAccountGroup({ platformKey, url }: ContactSocialAccount) {
  const group = new FormGroup({
    platformKey: new FormControl(platformKey, { nonNullable: true }),
    url: requiredText(webAddress),
  });
  group.controls.url.setValue(url);
  return group;
}

export type ContactSocialAccountGroup = ReturnType<typeof createContactSocialAccountGroup>;

export function createContactPageFormGroup() {
  return new FormGroup({
    title: requiredText(),
    englishTitle: new FormControl('', { nonNullable: true }),
    introduction: requiredText(),
    englishIntroduction: new FormControl('', { nonNullable: true }),
    supportPhone: requiredText(phoneNumber),
    supportEmail: requiredText(contactEmail),
    /** One row per official account; each shown row needs its link. */
    socialAccounts: new FormArray<ContactSocialAccountGroup>([]),
  });
}

export type ContactPageFormGroup = ReturnType<typeof createContactPageFormGroup>;
export type ContactPageFormValue = ReturnType<ContactPageFormGroup['getRawValue']>;

/** Rebuilds the account rows, since the saved page can hold any number of them. */
export function fillContactPageForm(form: ContactPageFormGroup, page: ContactPage): void {
  const accounts = form.controls.socialAccounts;
  accounts.clear({ emitEvent: false });
  page.socialAccounts.forEach((account) =>
    accounts.push(createContactSocialAccountGroup(account), { emitEvent: false }),
  );
  form.reset({ ...page, socialAccounts: [...page.socialAccounts] });
}

export function toContactPageDraft(value: ContactPageFormValue): ContactPageDraft {
  const { socialAccounts, ...texts } = value;
  const trimmedTexts = Object.fromEntries(
    Object.entries(texts).map(([field, text]) => [field, text.trim()]),
  ) as Omit<ContactPageFormValue, 'socialAccounts'>;
  return {
    ...trimmedTexts,
    socialAccounts: socialAccounts.map((account) => ({
      platformKey: account.platformKey,
      url: account.url.trim(),
    })),
  };
}
