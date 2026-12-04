import { toLegacyContactLinks, toLiveContactSocialLinks } from './live-contact-social-accounts';
import { inBothLanguages } from '../../../shared/data/in-both-languages';
import { setTranslatedField } from '../../../shared/data/set-translated-field';
import { toTranslatedText } from '../../../shared/data/translated-text';
import { AboutPageDraft } from '../models/about-page-draft';
import { ContactPageDraft } from '../models/contact-page-draft';
import { FaqQuestionDraft } from '../models/faq-question-draft';
import { LegalPageDraft } from '../models/legal-page-draft';
import { ProviderJoinPageDraft } from '../models/provider-join-page-draft';

// PHP reads a body only on POST, so a save names its real method inside it.
const PUT_OVER_POST = 'PUT';
// The panel has no drafts: every save publishes the page.
const PUBLISHED_STATUS = 'published';

/** Multipart, so the banner travels with the fields. The server wants 1 or 0 for the flag; English goes only when typed. */
export function toLiveAboutForm(draft: AboutPageDraft): FormData {
  const form = new FormData();
  form.set('_method', PUT_OVER_POST);
  setTranslatedField(form, 'title', draft.title, draft.englishTitle);
  setTranslatedField(form, 'summary', draft.summary, draft.englishSummary);
  form.set('phone', draft.phone);
  form.set('email', draft.email);
  setTranslatedField(form, 'address', draft.address, draft.englishAddress);
  form.set('status', PUBLISHED_STATUS);
  form.set('isBannerRemoved', draft.isBannerRemoved ? '1' : '0');
  if (draft.banner) {
    form.set('banner', draft.banner);
  }
  return form;
}

export function toLiveLegalBody(draft: LegalPageDraft) {
  return {
    _method: PUT_OVER_POST,
    title: toTranslatedText(draft.title, draft.englishTitle),
    body: toTranslatedText(draft.body, draft.englishBody),
    status: PUBLISHED_STATUS,
  };
}

export function toLiveContactBody({
  title,
  englishTitle,
  introduction,
  englishIntroduction,
  socialAccounts,
  ...contact
}: ContactPageDraft) {
  return {
    _method: PUT_OVER_POST,
    title: toTranslatedText(title, englishTitle),
    introduction: toTranslatedText(introduction, englishIntroduction),
    ...contact,
    socialLinks: toLiveContactSocialLinks(socialAccounts),
    ...toLegacyContactLinks(socialAccounts),
    status: PUBLISHED_STATUS,
  };
}

export function toLiveProviderJoinBody({ title, englishTitle, ...page }: ProviderJoinPageDraft) {
  return {
    _method: PUT_OVER_POST,
    title: toTranslatedText(title, englishTitle),
    ...page,
    body: inBothLanguages(page.registrationFormUrl),
    status: PUBLISHED_STATUS,
  };
}

export function toLiveFaqBody(draft: FaqQuestionDraft) {
  return {
    question: toTranslatedText(draft.question, draft.englishQuestion),
    answer: toTranslatedText(draft.answer, draft.englishAnswer),
  };
}
