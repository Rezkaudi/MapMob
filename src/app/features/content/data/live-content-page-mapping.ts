import { englishTextOf } from '../../../shared/data/english-text-of';
import { LiveTranslations } from '../../../shared/data/live-translations';
import { toIsoDay } from '../../../shared/formatting/iso-day';
import { AboutPage } from '../models/about-page';
import { ContactPage } from '../models/contact-page';
import { ContentPage } from '../models/content-page';
import { ContentPageKind } from '../models/content-page-kind';
import { LegalPageKind } from '../models/content-page-kind';
import { FaqQuestion } from '../models/faq-question';
import { LegalPage } from '../models/legal-page';
import { ProviderJoinPage } from '../models/provider-join-page';
import { toArabicPageTitle } from './arabic-page-title';
import { LiveAboutPage } from './live-about-page';
import { LiveContactPage } from './live-contact-page';
import { LiveContentPage } from './live-content-page';
import { LiveFaqQuestion } from './live-faq-question';
import { LiveLegalPage } from './live-legal-page';
import { LiveProviderJoinPage } from './live-provider-join-page';

const PUBLISHED_STATUS = 'published';

function englishOf(live: { translations?: LiveTranslations | null }, field: string): string {
  return englishTextOf(live.translations?.[field]);
}

/** The server's list cannot tell the terms from the privacy page, so each row comes from its own page. */
export function toContentPage(kind: ContentPageKind, live: LiveContentPage): ContentPage {
  return {
    kind,
    title: toArabicPageTitle(kind, live.title),
    updatedOn: toIsoDay(live.updatedAt),
    status: live.status === PUBLISHED_STATUS ? 'published' : 'unpublished',
  };
}

export function toAboutPage(live: LiveAboutPage): AboutPage {
  return {
    title: toArabicPageTitle('about', live.title),
    englishTitle: englishOf(live, 'title'),
    bannerUrl: live.bannerUrl,
    summary: live.summary ?? '',
    englishSummary: englishOf(live, 'summary'),
    phone: live.phone ?? '',
    email: live.email ?? '',
    address: live.address ?? '',
    englishAddress: live.addressEn ?? '',
  };
}

export function toLegalPage(kind: LegalPageKind, live: LiveLegalPage): LegalPage {
  return {
    title: toArabicPageTitle(kind, live.title),
    englishTitle: englishOf(live, 'title'),
    body: live.body ?? '',
    englishBody: englishOf(live, 'body'),
  };
}

export function toContactPage(live: LiveContactPage): ContactPage {
  return {
    title: toArabicPageTitle('contact', live.title),
    englishTitle: englishOf(live, 'title'),
    introduction: live.introduction ?? '',
    englishIntroduction: englishOf(live, 'introduction'),
    supportPhone: live.supportPhone ?? '',
    supportEmail: live.supportEmail ?? '',
    facebookUrl: live.facebookUrl ?? '',
    instagramUrl: live.instagramUrl ?? '',
    telegramUrl: live.telegramUrl ?? '',
    whatsappUrl: live.whatsappUrl ?? '',
  };
}

export function toProviderJoinPage(live: LiveProviderJoinPage): ProviderJoinPage {
  return {
    title: toArabicPageTitle('provider-join', live.title),
    englishTitle: englishOf(live, 'title'),
    registrationFormUrl: live.registrationFormUrl || live.body || '',
  };
}

export function toFaqQuestion(live: LiveFaqQuestion): FaqQuestion {
  return {
    id: live.id,
    question: live.question,
    englishQuestion: englishOf(live, 'question'),
    answer: live.answer,
    englishAnswer: englishOf(live, 'answer'),
  };
}
