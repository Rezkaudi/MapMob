import { AboutPage } from '../models/about-page';
import { ContactPage } from '../models/contact-page';
import { ContentPage } from '../models/content-page';
import { FaqQuestion } from '../models/faq-question';
import { LegalPage } from '../models/legal-page';
import { ProviderJoinPage } from '../models/provider-join-page';

export function buildContentPage(overrides: Partial<ContentPage> = {}): ContentPage {
  return {
    kind: 'about',
    title: 'عن التطبيق',
    updatedOn: '2024-01-26',
    status: 'published',
    ...overrides,
  };
}

export function buildAboutPage(overrides: Partial<AboutPage> = {}): AboutPage {
  return {
    title: 'عن التطبيق',
    englishTitle: 'About the app',
    bannerUrl: 'assets/images/about-app-banner.png',
    summary: '<p>هذا التطبيق هو أداتك الشاملة لاستكشاف أفضل الأماكن.</p>',
    englishSummary: '<p>This app is your full tool to find the best places.</p>',
    phone: '+963 933 123 456',
    email: 'contact@mapmob.app',
    address: 'طرطوس، شارع الثورة',
    englishAddress: 'Tartus, Al Thawra Street',
    ...overrides,
  };
}

export function buildLegalPage(overrides: Partial<LegalPage> = {}): LegalPage {
  return {
    title: 'الشروط و الأحكام',
    englishTitle: 'Terms and conditions',
    body: '<p>مرحباً بك في MapMob.</p>',
    englishBody: '<p>Welcome to MapMob.</p>',
    ...overrides,
  };
}

export function buildContactPage(overrides: Partial<ContactPage> = {}): ContactPage {
  return {
    title: 'تواصل معنا',
    englishTitle: 'Contact us',
    introduction: 'إذا كان لديك أي استفسار أو تحتاج إلى مساعدة، يسعدنا التواصل معك.',
    englishIntroduction: 'If you have a question or need help, we are happy to hear from you.',
    supportPhone: '+963 933 123 456',
    supportEmail: 'contact@mapmob.app',
    socialAccounts: [
      { platformKey: 'facebook', url: 'https://facebook.com/mapmobapp' },
      { platformKey: 'instagram', url: 'https://instagram.com/mapmobapp' },
      { platformKey: 'telegram', url: 'https://t.me/mapmobsupport' },
      { platformKey: 'whatsapp', url: 'https://wa.me/966123456789' },
    ],
    ...overrides,
  };
}

export function buildFaqQuestion(overrides: Partial<FaqQuestion> = {}): FaqQuestion {
  return {
    id: 'faq-1',
    question: 'ما هو تطبيق MapMob؟',
    englishQuestion: 'What is MapMob?',
    answer: 'MapMob هو دليل جغرافي ذكي وتفاعلي.',
    englishAnswer: 'MapMob is a smart, interactive map guide.',
    ...overrides,
  };
}

export function buildProviderJoinPage(overrides: Partial<ProviderJoinPage> = {}): ProviderJoinPage {
  return {
    title: 'انضم إلينا كمقدم خدمة',
    englishTitle: 'Join us as a service provider',
    registrationFormUrl: 'https://docs.google.com/forms/d/mapmob-join',
    ...overrides,
  };
}
