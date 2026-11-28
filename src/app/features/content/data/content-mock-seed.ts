import { ContentPage } from '../models/content-page';
import { ContentMockSeed } from './content-mock-database';
import { PRIVACY_MOCK_BODY, TERMS_MOCK_BODY } from './legal-mock-texts';

const DESIGN_UPDATE_DAY = '2024-01-26';

function publishedPage(kind: ContentPage['kind'], title: string): ContentPage {
  return { kind, title, updatedOn: DESIGN_UPDATE_DAY, status: 'published' };
}

/** The copy the content frames draw. Answers 2–4 are not in the design, so they are written here. */
export const CONTENT_MOCK_SEED: ContentMockSeed = {
  pages: [
    publishedPage('about', 'عن التطبيق'),
    publishedPage('terms', 'الشروط و الأحكام'),
    publishedPage('privacy', 'سياسة الخصوصية'),
    publishedPage('provider-join', 'انضم إلينا كمقدم خدمة'),
    publishedPage('contact', 'تواصل معنا'),
    publishedPage('faq', 'الأسئلة الشائعة'),
  ],
  about: {
    title: 'عن التطبيق',
    englishTitle: 'About the app',
    bannerUrl: 'assets/images/about-app-banner.png',
    summary:
      '<p>هذا التطبيق هو أداتك الشاملة لاستكشاف أفضل الأماكن والخدمات من حولك. تم تصميمه بعناية ليقدم تجربة مستخدم سلسة وعصرية، معتمداً على أحدث التقنيات لتوفير نتائج دقيقة وسريعة تلبي احتياجاتك اليومية.</p>',
    englishSummary:
      '<p>This app is your full tool to find the best places and services around you.</p>',
    phone: '+963 933 123 456',
    email: 'contact@mapmob.app',
    address: 'طرطوس، شارع الثورة',
    englishAddress: 'Tartus, Al Thawra Street',
  },
  legal: {
    terms: {
      title: 'الشروط و الأحكام',
      englishTitle: 'Terms and conditions',
      body: TERMS_MOCK_BODY,
      englishBody: '',
    },
    privacy: {
      title: 'سياسة الخصوصية',
      englishTitle: 'Privacy policy',
      body: PRIVACY_MOCK_BODY,
      englishBody: '',
    },
  },
  contact: {
    title: 'تواصل معنا',
    englishTitle: 'Contact us',
    englishIntroduction:
      'If you have a question or need help, we are happy to hear from you through any support channel.',
    introduction:
      'إذا كان لديك أي استفسار أو تحتاج إلى مساعدة، يسعدنا التواصل معك عبر إحدى وسائل الدعم المتاحة.',
    supportPhone: '+963 933 123 456',
    supportEmail: 'contact@mapmob.app',
    socialAccounts: [
      { platformKey: 'facebook', url: 'https://facebook.com/mapmobapp' },
      { platformKey: 'instagram', url: 'https://instagram.com/mapmobapp' },
      { platformKey: 'telegram', url: 'https://t.me/mapmobsupport' },
      { platformKey: 'whatsapp', url: 'https://wa.me/966123456789' },
    ],
  },
  // The frame's title box repeats "الشروط و الأحكام" and its link reads "docs.google.com.forms";
  // both are copy slips, so the seed uses the page's own name and a well-formed address.
  providerJoin: {
    title: 'انضم إلينا كمقدم خدمة',
    englishTitle: 'Join us as a service provider',
    registrationFormUrl: 'https://docs.google.com/forms',
  },
  questions: [
    {
      id: 'faq-1',
      englishQuestion: 'What is MapMob?',
      englishAnswer:
        'MapMob is a smart, interactive map guide that helps you find the best places and local services in your city.',
      question: 'ما هو تطبيق MapMob؟',
      answer:
        'MapMob هو دليل جغرافي ذكي وتفاعلي يساعدك على استكشاف مدينتك بسهولة، والعثور على أفضل الأماكن والمتاجر والخدمات المحلية من صيدليات ومطاعم ومرافق حيوية.',
    },
    {
      id: 'faq-2',
      englishQuestion: 'How do I find places near me?',
      englishAnswer:
        'Let the app use your location, then open the map or pick a category to see the nearest places.',
      question: 'كيف يمكنني العثور على الأماكن القريبة مني؟',
      answer:
        'اسمح للتطبيق باستخدام موقعك، ثم افتح الخريطة أو اختر تصنيفاً لتظهر لك الأماكن الأقرب إليك مرتبة حسب المسافة.',
    },
    {
      id: 'faq-3',
      englishQuestion: 'How do I change the location or area?',
      englishAnswer:
        'On the home screen, tap the area name at the top, then pick the governorate and area you want.',
      question: 'كيف أغير الموقع أو المنطقة؟',
      answer:
        'من الشاشة الرئيسية اضغط على اسم المنطقة في الأعلى، ثم اختر المحافظة والمنطقة التي تريدها.',
    },
    {
      id: 'faq-4',
      englishQuestion: 'How do I report a problem or wrong details?',
      englishAnswer:
        'Open the place page, tap "Report a problem", pick the problem type, write the details and send.',
      question: 'كيف يمكنني إرسال بلاغ عن مشكلة أو بيانات غير صحيحة؟',
      answer:
        'افتح صفحة المكان، ثم اضغط على "إبلاغ عن مشكلة"، واختر نوع المشكلة واكتب التفاصيل ثم أرسل البلاغ.',
    },
  ],
};
