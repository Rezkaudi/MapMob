import type { FaqQuestion } from '../../../content/models/faq-question';

export const CONTENT_PAGES = [
  { kind: 'about', title: 'عن التطبيق', updatedAt: '2026-09-20T10:00:00Z', status: 'published' },
  {
    kind: 'terms',
    title: 'الشروط والأحكام',
    updatedAt: '2026-09-18T10:00:00Z',
    status: 'published',
  },
  {
    kind: 'privacy',
    title: 'سياسة الخصوصية',
    updatedAt: '2026-09-18T10:00:00Z',
    status: 'published',
  },
  {
    kind: 'provider-join',
    title: 'انضم إلينا كمقدم خدمة',
    updatedAt: '2026-10-28T10:00:00Z',
    status: 'published',
  },
  { kind: 'contact', title: 'تواصل معنا', updatedAt: '2026-09-15T10:00:00Z', status: 'published' },
  { kind: 'faq', title: 'الأسئلة الشائعة', updatedAt: '2026-09-22T10:00:00Z', status: 'published' },
];

export const ABOUT_PAGE = {
  status: 'published',
  updatedAt: '2026-09-20T10:00:00Z',
  title: 'عن التطبيق',
  englishTitle: 'About the app',
  bannerUrl: 'https://api.mapmob.com.co/storage/content/about-banner.png',
  summary: '<p>ماب موب دليلك إلى أقرب الأماكن.</p>',
  englishSummary: '<p>MapMob is your guide to nearby places.</p>',
  phone: '0931234567',
  email: 'info@mapmob.com',
  address: 'دمشق، سوريا',
  englishAddress: 'Damascus, Syria',
};

export const ABOUT_FORM = {
  title: 'عن التطبيق',
  englishTitle: 'About the app',
  summary: '<p>ماب موب دليلك إلى أقرب الأماكن.</p>',
  englishSummary: '<p>MapMob is your guide to nearby places.</p>',
  phone: '0931234567',
  email: 'info@mapmob.com',
  address: 'دمشق، سوريا',
  englishAddress: 'Damascus, Syria',
  status: 'published',
  banner: '@about-banner.png',
  isBannerRemoved: false,
};

export const LEGAL_PAGE = {
  status: 'published',
  updatedAt: '2026-09-18T10:00:00Z',
  title: 'الشروط والأحكام',
  englishTitle: 'Terms and conditions',
  body: '<h2>مقدمة</h2><p>باستخدامك التطبيق فإنك توافق على...</p>',
  englishBody: '<h2>Introduction</h2><p>By using the app you agree to...</p>',
};

export const CONTACT_PAGE = {
  status: 'published',
  updatedAt: '2026-09-15T10:00:00Z',
  title: 'تواصل معنا',
  englishTitle: 'Contact us',
  introduction: '<p>نحن هنا لمساعدتك</p>',
  englishIntroduction: '<p>We are here to help</p>',
  supportPhone: '0931234567',
  supportEmail: 'support@mapmob.com',
  socialLinks: [
    { platform: 'facebook', url: 'https://facebook.com/mapmob', sortOrder: 0 },
    { platform: 'telegram', url: 'https://t.me/mapmob', sortOrder: 1 },
    { platform: 'whatsapp', url: 'https://wa.me/963931234567', sortOrder: 2 },
  ],
};

export const PROVIDER_JOIN_PAGE = {
  status: 'published',
  updatedAt: '2026-10-28T10:00:00Z',
  title: 'انضم إلينا كمقدم خدمة',
  englishTitle: 'Join us as a service provider',
  registrationFormUrl: 'https://docs.google.com/forms/d/e/mapmob-providers/viewform',
};

export const FAQ_QUESTION = {
  id: 'q1',
  question: 'كيف أضيف متجري؟',
  englishQuestion: 'How do I add my store?',
  answer: '<p>من صفحة التسجيل في التطبيق.</p>',
  englishAnswer: '<p>From the sign-up page in the app.</p>',
} satisfies FaqQuestion;

/** What a save sends: the page's own fields and the chosen status, never updatedAt. */
export const LEGAL_FORM = {
  title: LEGAL_PAGE.title,
  englishTitle: LEGAL_PAGE.englishTitle,
  body: LEGAL_PAGE.body,
  englishBody: LEGAL_PAGE.englishBody,
  status: 'published',
};

export const CONTACT_FORM = (({ updatedAt: _updatedAt, ...form }) => form)(CONTACT_PAGE);

export const PROVIDER_JOIN_FORM = (({ updatedAt: _updatedAt, ...form }) => form)(
  PROVIDER_JOIN_PAGE,
);
