import { GameQuestionErrors } from '../../state/game-form-errors';

/** One text box of a question: the question itself or one of its choices, in one language. */
export interface GameQuestionField {
  readonly control: keyof GameQuestionErrors;
  /** Ends the input id: `game-question-0-first`. */
  readonly idSuffix: string;
  readonly label: string;
  readonly placeholder: string;
  readonly isEnglish: boolean;
}

export interface GameQuestionLanguage {
  readonly key: 'ar' | 'en';
  readonly text: GameQuestionField;
  readonly firstOption: GameQuestionField;
  readonly secondOption: GameQuestionField;
}

/** The frame asks for the Arabic question and choices, then the English ones. */
export const GAME_QUESTION_LANGUAGES: readonly GameQuestionLanguage[] = [
  {
    key: 'ar',
    text: {
      control: 'text',
      idSuffix: 'text',
      label: 'نص السؤال بالعربي',
      placeholder: 'اكتب نص السؤال بالعربي',
      isEnglish: false,
    },
    firstOption: {
      control: 'firstOption',
      idSuffix: 'first',
      label: 'الخيار الأول بالعربي',
      placeholder: 'اكتب الخيار الأول بالعربي',
      isEnglish: false,
    },
    secondOption: {
      control: 'secondOption',
      idSuffix: 'second',
      label: 'الخيار الثاني بالعربي',
      placeholder: 'اكتب الخيار الثاني بالعربي',
      isEnglish: false,
    },
  },
  {
    key: 'en',
    text: {
      control: 'englishText',
      idSuffix: 'english-text',
      label: 'نص السؤال بالانكليزي',
      placeholder: 'Write the question in English',
      isEnglish: true,
    },
    firstOption: {
      control: 'firstEnglishOption',
      idSuffix: 'english-first',
      label: 'الخيار الأول بالانكليزي',
      placeholder: 'Write the first choice in English',
      isEnglish: true,
    },
    secondOption: {
      control: 'secondEnglishOption',
      idSuffix: 'english-second',
      label: 'الخيار الثاني بالانكليزي',
      placeholder: 'Write the second choice in English',
      isEnglish: true,
    },
  },
];
