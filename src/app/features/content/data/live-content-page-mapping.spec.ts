import {
  toAboutPage,
  toContactPage,
  toContentPage,
  toFaqQuestion,
  toLegalPage,
  toProviderJoinPage,
} from './live-content-page-mapping';

const SAVED_AT = '2026-10-15T18:09:59+00:00';

describe('live content page mapping', () => {
  it('turns a saved page into its table row', () => {
    expect(
      toContentPage('terms', { title: 'الشروط', status: 'published', updatedAt: SAVED_AT }),
    ).toEqual({ kind: 'terms', title: 'الشروط', updatedOn: '2026-10-15', status: 'published' });
  });

  it('reads a page the server keeps as a draft as not published', () => {
    expect(
      toContentPage('terms', { title: 'الشروط', status: 'draft', updatedAt: SAVED_AT }).status,
    ).toBe('unpublished');
  });

  it('shows the Arabic page name when the server sends a title with no Arabic in it', () => {
    const row = (kind: 'about' | 'contact' | 'provider-join', title: string) =>
      toContentPage(kind, { title, status: 'published', updatedAt: SAVED_AT }).title;

    expect(row('about', 'About The App')).toBe('عن التطبيق');
    expect(row('contact', 'Contact Us')).toBe('تواصل معنا');
    expect(row('provider-join', 'provider-join')).toBe('انضم إلينا كمقدم خدمة');
    expect(row('about', 'من نحن')).toBe('من نحن');
  });

  it('reads the English texts when the server sends them in both languages', () => {
    const meta = { status: 'published' as const, updatedAt: SAVED_AT };
    const translations = {
      title: { ar: 'الشروط', en: 'Terms' },
      body: { ar: '<p>نص</p>', en: '<p>Text</p>' },
    };

    expect(
      toLegalPage('terms', { ...meta, title: 'الشروط', body: null, translations }),
    ).toMatchObject({ englishTitle: 'Terms', englishBody: '<p>Text</p>' });
    expect(toLegalPage('terms', { ...meta, title: 'الشروط', body: null })).toMatchObject({
      englishTitle: '',
      englishBody: '',
    });
  });

  it('reads a question with its English text, or empty English when the server sends one language', () => {
    expect(
      toFaqQuestion({
        id: '1',
        question: 'كيف؟',
        answer: 'هكذا',
        translations: {
          question: { ar: 'كيف؟', en: 'How?' },
          answer: { ar: 'هكذا', en: 'Like this' },
        },
      }),
    ).toEqual({
      id: '1',
      question: 'كيف؟',
      englishQuestion: 'How?',
      answer: 'هكذا',
      englishAnswer: 'Like this',
    });
    expect(toFaqQuestion({ id: '2', question: 'س', answer: 'ج' }).englishQuestion).toBe('');
  });

  it('opens each editor with the Arabic name in place of an English title', () => {
    const meta = { status: 'published' as const, updatedAt: SAVED_AT };

    expect(toLegalPage('privacy', { ...meta, title: 'Privacy Policy', body: null }).title).toBe(
      'سياسة الخصوصية',
    );
    expect(
      toProviderJoinPage({ ...meta, title: 'provider-join', registrationFormUrl: null }).title,
    ).toBe('انضم إلينا كمقدم خدمة');
    expect(
      toAboutPage({
        ...meta,
        title: 'About The App',
        bannerUrl: null,
        summary: null,
        phone: null,
        email: null,
        address: null,
      }).title,
    ).toBe('عن التطبيق');
  });

  it('reads the about page, with empty text for what was never saved', () => {
    expect(
      toAboutPage({
        title: 'عن التطبيق',
        status: 'published',
        updatedAt: SAVED_AT,
        bannerUrl: null,
        summary: '<p>دليلك</p>',
        phone: null,
        email: 'info@mapmob.com',
        address: null,
      }),
    ).toEqual({
      title: 'عن التطبيق',
      englishTitle: '',
      bannerUrl: null,
      summary: '<p>دليلك</p>',
      englishSummary: '',
      phone: '',
      email: 'info@mapmob.com',
      address: '',
      englishAddress: '',
    });
  });

  it('reads the English address from the translations', () => {
    const page = toAboutPage({
      title: 'عن التطبيق',
      status: 'published',
      updatedAt: SAVED_AT,
      bannerUrl: null,
      summary: null,
      phone: null,
      email: null,
      address: 'طرطوس',
      translations: { address: { ar: 'طرطوس', en: 'Tartus' } },
    });

    expect([page.address, page.englishAddress]).toEqual(['طرطوس', 'Tartus']);
  });

  it('reads a legal page that has no text yet', () => {
    expect(
      toLegalPage('privacy', {
        title: 'سياسة الخصوصية',
        status: 'draft',
        updatedAt: SAVED_AT,
        body: null,
      }),
    ).toEqual({ title: 'سياسة الخصوصية', englishTitle: '', body: '', englishBody: '' });
  });

  it('reads the contact page', () => {
    const contact = toContactPage({
      title: 'تواصل معنا',
      status: 'published',
      updatedAt: SAVED_AT,
      introduction: '<p>نحن هنا</p>',
      supportPhone: '0936318327',
      supportEmail: 'support@mapmob.com',
      facebookUrl: null,
      instagramUrl: 'https://instagram.com/mapmob',
      telegramUrl: null,
      whatsappUrl: null,
    });

    expect(contact.introduction).toBe('<p>نحن هنا</p>');
    expect(contact.socialAccounts).toEqual([
      { platformKey: 'instagram', url: 'https://instagram.com/mapmob' },
    ]);
  });

  it('reads the contact accounts from the saved list when the server sends one', () => {
    const contact = toContactPage({
      title: 'تواصل معنا',
      status: 'published',
      updatedAt: SAVED_AT,
      introduction: null,
      supportPhone: null,
      supportEmail: null,
      facebookUrl: 'https://facebook.com/old',
      instagramUrl: null,
      telegramUrl: null,
      whatsappUrl: null,
      socialLinks: [
        { platform: 'tiktok', url: 'https://tiktok.com/@mapmobapp', sortOrder: 1 },
        { platform: 'facebook', url: 'https://facebook.com/mapmobapp', sortOrder: 0 },
      ],
    });

    expect(contact.socialAccounts).toEqual([
      { platformKey: 'facebook', url: 'https://facebook.com/mapmobapp' },
      { platformKey: 'tiktok', url: 'https://tiktok.com/@mapmobapp' },
    ]);
  });

  it('reads the join page, with an empty link when none was saved', () => {
    expect(
      toProviderJoinPage({
        title: 'انضم إلينا كمقدم خدمة',
        status: 'published',
        updatedAt: SAVED_AT,
        registrationFormUrl: null,
      }),
    ).toEqual({ title: 'انضم إلينا كمقدم خدمة', englishTitle: '', registrationFormUrl: '' });
  });

  it('takes the link from body when the server has no link field', () => {
    expect(
      toProviderJoinPage({
        title: 'انضم إلينا كمقدم خدمة',
        status: 'published',
        updatedAt: SAVED_AT,
        body: 'https://forms.app/join',
      }).registrationFormUrl,
    ).toBe('https://forms.app/join');
  });
});
