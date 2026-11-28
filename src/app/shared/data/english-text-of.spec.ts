import { englishTextOf } from './english-text-of';

describe('englishTextOf', () => {
  it('gives the English words the server keeps', () => {
    expect(englishTextOf({ ar: 'حلب', en: 'Aleppo' })).toBe('Aleppo');
  });

  it('gives an empty text when the English copy only repeats the Arabic one', () => {
    expect(englishTextOf({ ar: 'حلب', en: 'حلب' })).toBe('');
  });

  it('gives an empty text when the server sends no English', () => {
    expect(englishTextOf({ ar: 'حلب' })).toBe('');
    expect(englishTextOf([])).toBe('');
    expect(englishTextOf(null)).toBe('');
    expect(englishTextOf(undefined)).toBe('');
  });
});
