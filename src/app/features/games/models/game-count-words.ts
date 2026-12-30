import { CountWords } from '../../../shared/formatting/arabic-count';

export const QUESTION_WORDS: CountWords = {
  one: 'سؤال واحد',
  two: 'سؤالان',
  few: 'أسئلة',
  many: 'سؤالاً',
};

export const WINNER_WORDS: CountWords = {
  one: 'فائز واحد',
  two: 'فائزان',
  few: 'فائزين',
  many: 'فائزاً',
};

export const SECOND_WORDS: CountWords = {
  one: 'ثانية واحدة',
  two: 'ثانيتان',
  few: 'ثوانٍ',
  many: 'ثانية',
};

export const VOTE_WORDS: CountWords = {
  one: 'صوت واحد',
  two: 'صوتان',
  few: 'أصوات',
  many: 'صوتاً',
};

/** The noun after "من أصل", next to its number. */
export const WINNER_TOTAL_WORDS: CountWords = {
  one: 'فائز',
  two: 'فائزين',
  few: 'فائزين',
  many: 'فائزاً',
};
