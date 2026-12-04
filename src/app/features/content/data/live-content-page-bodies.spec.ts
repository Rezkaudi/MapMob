import { buildContactPage, buildProviderJoinPage } from '../testing/content-fixture';
import {
  toLiveAboutForm,
  toLiveContactBody,
  toLiveFaqBody,
  toLiveLegalBody,
  toLiveProviderJoinBody,
} from './live-content-page-bodies';

describe('live content page bodies', () => {
  it('sends the about page as multipart with both languages and PUT inside the POST', () => {
    const banner = new File(['x'], 'banner.png', { type: 'image/png' });

    const form = toLiveAboutForm({
      title: 'عن التطبيق',
      englishTitle: 'About the app',
      summary: '<p>دليلك</p>',
      englishSummary: '<p>Your guide</p>',
      phone: '0936318327',
      email: 'info@mapmob.com',
      address: 'طرطوس',
      englishAddress: 'Tartus',
      banner,
      isBannerRemoved: false,
    });

    expect(form.get('_method')).toBe('PUT');
    expect([form.get('title[ar]'), form.get('title[en]')]).toEqual(['عن التطبيق', 'About the app']);
    expect([form.get('summary[ar]'), form.get('summary[en]')]).toEqual([
      '<p>دليلك</p>',
      '<p>Your guide</p>',
    ]);
    expect([form.get('address[ar]'), form.get('address[en]')]).toEqual(['طرطوس', 'Tartus']);
    expect(form.get('banner')).toBeInstanceOf(File);
    expect(form.get('isBannerRemoved')).toBe('0');
    expect(form.get('status')).toBe('published');
  });

  it('says 1 when the admin removed the banner', () => {
    const form = toLiveAboutForm({
      title: 'x',
      englishTitle: '',
      summary: '',
      englishSummary: '',
      phone: '',
      email: '',
      address: '',
      englishAddress: '',
      banner: null,
      isBannerRemoved: true,
    });

    expect(form.get('isBannerRemoved')).toBe('1');
    expect(form.has('banner')).toBe(false);
    expect(form.has('title[en]')).toBe(false);
    expect(form.has('summary[en]')).toBe(false);
    expect(form.has('address[en]')).toBe(false);
  });

  it('sends a legal page as JSON with both languages, always published', () => {
    expect(
      toLiveLegalBody({
        title: 'الشروط',
        englishTitle: 'Terms',
        body: '<p>نص</p>',
        englishBody: '<p>Text</p>',
      }),
    ).toEqual({
      _method: 'PUT',
      title: { ar: 'الشروط', en: 'Terms' },
      body: { ar: '<p>نص</p>', en: '<p>Text</p>' },
      status: 'published',
    });
  });

  it('leaves out English that is empty, so the saved English stays', () => {
    const body = toLiveLegalBody({
      title: 'الشروط',
      englishTitle: 'Terms',
      body: '<p>نص</p>',
      englishBody: '',
    });

    expect(body.body).toEqual({ ar: '<p>نص</p>' });
  });

  it('sends the provider-join title in both languages', () => {
    const body = toLiveProviderJoinBody(buildProviderJoinPage({ englishTitle: 'Join us' }));

    expect(body.title).toEqual({ ar: buildProviderJoinPage().title, en: 'Join us' });
    expect(body).not.toHaveProperty('englishTitle');
  });

  it('sends the contact page as JSON with the introduction in both languages', () => {
    const body = toLiveContactBody(buildContactPage());

    expect(body._method).toBe('PUT');
    expect(body.title).toEqual({ ar: 'تواصل معنا', en: 'Contact us' });
    expect(body.introduction).toEqual({
      ar: buildContactPage().introduction,
      en: buildContactPage().englishIntroduction,
    });
    expect(body).not.toHaveProperty('englishTitle');
    expect(body).not.toHaveProperty('englishIntroduction');
    expect(body.supportPhone).toBe(buildContactPage().supportPhone);
    expect(body.status).toBe('published');
    expect(body).not.toHaveProperty('socialAccounts');
  });

  it('sends the accounts as a list, and fills the four single links the server still keeps', () => {
    const body = toLiveContactBody(
      buildContactPage({
        socialAccounts: [
          { platformKey: 'instagram', url: 'https://instagram.com/mapmobapp' },
          { platformKey: 'tiktok', url: 'https://tiktok.com/@mapmobapp' },
        ],
      }),
    );

    expect(body.socialLinks).toEqual([
      { platform: 'instagram', url: 'https://instagram.com/mapmobapp', sortOrder: 0 },
      { platform: 'tiktok', url: 'https://tiktok.com/@mapmobapp', sortOrder: 1 },
    ]);
    expect(body.instagramUrl).toBe('https://instagram.com/mapmobapp');
    expect(body).not.toHaveProperty('facebookUrl');
  });

  it('sends a question and its answer in both languages', () => {
    expect(
      toLiveFaqBody({
        question: 'كيف؟',
        englishQuestion: 'How?',
        answer: '<p>هكذا</p>',
        englishAnswer: '',
      }),
    ).toEqual({
      question: { ar: 'كيف؟', en: 'How?' },
      answer: { ar: '<p>هكذا</p>' },
    });
  });
});
