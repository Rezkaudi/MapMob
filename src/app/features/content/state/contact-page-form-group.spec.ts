import { buildContactPage } from '../testing/content-fixture';
import {
  createContactPageFormGroup,
  fillContactPageForm,
  toContactPageDraft,
} from './contact-page-form-group';

describe('createContactPageFormGroup', () => {
  it('accepts the saved contact page', () => {
    const form = createContactPageFormGroup();

    fillContactPageForm(form, buildContactPage());

    expect(form.getRawValue()).toEqual(buildContactPage());
    expect(form.valid).toBe(true);
  });

  it('keeps the English title and introduction optional', () => {
    const form = createContactPageFormGroup();

    fillContactPageForm(form, { ...buildContactPage(), englishTitle: '', englishIntroduction: '' });

    expect(form.valid).toBe(true);
  });

  it('needs every field, a real phone and email, and web links', () => {
    const form = createContactPageFormGroup();
    fillContactPageForm(form, {
      ...buildContactPage(),
      introduction: ' ',
      supportPhone: 'هاتف',
      supportEmail: 'mapmob',
      socialAccounts: [
        { platformKey: 'facebook', url: 'facebook.com/mapmobapp' },
        { platformKey: 'whatsapp', url: '' },
        { platformKey: 'telegram', url: 'https://t.me/mapmobsupport' },
      ],
    });
    const links = form.controls.socialAccounts.controls;

    expect(form.controls.introduction.invalid).toBe(true);
    expect(form.controls.supportPhone.invalid).toBe(true);
    expect(form.controls.supportEmail.invalid).toBe(true);
    expect(links[0].controls.url.invalid).toBe(true);
    expect(links[1].controls.url.invalid).toBe(true);
    expect(links[2].controls.url.valid).toBe(true);
  });
});

describe('toContactPageDraft', () => {
  it('trims every field', () => {
    const page = buildContactPage();

    const draft = toContactPageDraft({
      ...page,
      title: ' تواصل معنا ',
      socialAccounts: [{ platformKey: 'telegram', url: ' https://t.me/x ' }],
    });

    expect(draft).toEqual({
      ...page,
      socialAccounts: [{ platformKey: 'telegram', url: 'https://t.me/x' }],
    });
  });
});
