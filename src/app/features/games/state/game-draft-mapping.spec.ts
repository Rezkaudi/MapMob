import { buildGameDetail } from '../testing/game-fixture';
import { toGameDraft, toGameFormValue } from './game-draft-mapping';
import { GameFormValue } from './game-form-group';

const QUESTION: GameFormValue['questions'][number] = {
  id: null,
  text: ' ما المشروب؟ ',
  englishText: ' What drink? ',
  firstOption: 'القهوة',
  firstEnglishOption: ' Coffee ',
  firstOptionId: null,
  secondOption: 'الشاي',
  secondEnglishOption: 'Tea',
  secondOptionId: null,
};

const VALUE: GameFormValue = {
  name: '  الأكثرية والأقلية ',
  description: '  ',
  startsOn: '2026-10-15',
  startTime: '18:00',
  timeZone: 'Asia/Damascus',
  voteSeconds: 10,
  maxPlayerCount: 50,
  questions: [QUESTION],
  prizeKind: 'cash',
  currency: 'SYP',
  prizeAmount: 50000,
  sponsorName: 'كافية النور',
  maxWinnerCount: 10,
};

describe('game draft mapping', () => {
  it('turns the form into what the server takes', () => {
    expect(toGameDraft(VALUE)).toEqual({
      name: 'الأكثرية والأقلية',
      description: null,
      startsAt: '2026-10-15T18:00:00+03:00',
      timeZone: 'Asia/Damascus',
      voteSeconds: 10,
      maxPlayerCount: 50,
      questions: [
        {
          text: 'ما المشروب؟',
          englishText: 'What drink?',
          options: ['القهوة', 'الشاي'],
          englishOptions: ['Coffee', 'Tea'],
        },
      ],
      prize: {
        kind: 'cash',
        value: { amount: 50000, currency: 'SYP' },
        sponsorName: null,
        maxWinnerCount: 10,
      },
    });
  });

  it('keeps the sponsor of a voucher', () => {
    const draft = toGameDraft({ ...VALUE, prizeKind: 'voucher' });
    expect(draft.prize.sponsorName).toBe('كافية النور');
  });

  it('sends an empty player cap as no cap', () => {
    expect(toGameDraft({ ...VALUE, maxPlayerCount: null }).maxPlayerCount).toBeNull();
  });

  it('fills the player cap from a saved game', () => {
    expect(toGameFormValue(buildGameDetail({ maxPlayerCount: 40 })).maxPlayerCount).toBe(40);
  });

  it('fills the form from a saved game, in its own time zone', () => {
    const value = toGameFormValue(buildGameDetail());
    expect(value).toMatchObject({
      name: 'الأكثرية والأقلية',
      description: 'صوت مع الأغلبية واربح جوائز',
      startsOn: '2026-10-15',
      startTime: '18:00',
      voteSeconds: 10,
      prizeAmount: 50000,
      sponsorName: '',
    });
    expect(value.questions).toEqual([
      {
        id: 'question-1',
        text: 'ما المشروب الذي يفضله معظم الأشخاص في الصباح؟',
        englishText: 'What drink do most people prefer in the morning?',
        firstOption: 'القهوة',
        firstEnglishOption: 'Coffee',
        firstOptionId: 'option-1',
        secondOption: 'الشاي',
        secondEnglishOption: 'Tea',
        secondOptionId: 'option-2',
      },
    ]);
  });

  it('keeps the saved ids of a question and its options from the saved game to the draft', () => {
    const value = toGameFormValue(buildGameDetail());
    expect(value.questions[0]).toMatchObject({
      id: 'question-1',
      firstOptionId: 'option-1',
      secondOptionId: 'option-2',
    });
    expect(toGameDraft(value).questions[0]).toEqual({
      id: 'question-1',
      text: 'ما المشروب الذي يفضله معظم الأشخاص في الصباح؟',
      englishText: 'What drink do most people prefer in the morning?',
      options: ['القهوة', 'الشاي'],
      englishOptions: ['Coffee', 'Tea'],
      optionIds: ['option-1', 'option-2'],
    });
  });

  it('sends a question added in the form without ids', () => {
    const draft = toGameDraft({
      ...VALUE,
      questions: [{ ...QUESTION, id: null, firstOptionId: null, secondOptionId: null }],
    });
    expect(draft.questions[0]).toEqual({
      text: 'ما المشروب؟',
      englishText: 'What drink?',
      options: ['القهوة', 'الشاي'],
      englishOptions: ['Coffee', 'Tea'],
    });
  });
});
