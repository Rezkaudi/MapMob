import { toTranslatedText } from './translated-text';

describe('toTranslatedText', () => {
  it('gives both languages when English is typed', () => {
    expect(toTranslatedText('من نحن', ' About us ')).toEqual({ ar: 'من نحن', en: 'About us' });
  });

  it('gives Arabic only when English is empty, so a save never wipes the saved English', () => {
    expect(toTranslatedText('من نحن', '  ')).toEqual({ ar: 'من نحن' });
  });
});
