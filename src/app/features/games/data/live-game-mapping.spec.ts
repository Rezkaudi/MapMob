import { GameDraft } from '../models/game-draft';
import { buildLiveGame } from '../testing/live-game-fixture';
import { toGameDetail, toGameEntry, toLiveGameBody } from './live-game-mapping';

const DRAFT: GameDraft = {
  name: 'لعبة',
  description: null,
  startsAt: '2026-11-01T18:00:00+03:00',
  timeZone: 'Asia/Damascus',
  voteSeconds: 10,
  maxPlayerCount: 20,
  questions: [
    {
      text: 'سؤال؟',
      englishText: 'Question?',
      options: ['نعم', 'لا'],
      englishOptions: ['Yes', 'No'],
    },
  ],
  prize: {
    kind: 'voucher',
    value: { amount: 1000, currency: 'SYP' },
    sponsorName: 'متجر',
    maxWinnerCount: 3,
  },
};

describe('live game mapping', () => {
  it('turns a server game into a table row', () => {
    expect(toGameEntry(buildLiveGame())).toEqual({
      id: '9',
      name: 'الأكثرية والأقلية',
      roundNumber: 9,
      startsAt: '2026-12-01T15:00:00+00:00',
      timeZone: 'Asia/Damascus',
      questionCount: 2,
      participantCount: 0,
      prize: {
        kind: 'cash',
        value: { amount: 50000, currency: 'SYP' },
        sponsorName: null,
        maxWinnerCount: 3,
      },
      status: 'scheduled',
    });
  });

  it('reads completed as finished', () => {
    expect(toGameEntry(buildLiveGame({ status: 'completed' })).status).toBe('finished');
  });

  it('reads an old server draft as scheduled, as the panel has no drafts', () => {
    expect(toGameEntry(buildLiveGame({ status: 'draft' })).status).toBe('scheduled');
  });

  it('counts the questions when the list has no count', () => {
    const game = buildLiveGame({
      questions_count: undefined,
      questions: [
        { id: 1, question: 'س؟', sort_order: 0, options: [] },
        { id: 2, question: 'ص؟', sort_order: 1, options: [] },
      ],
    });
    expect(toGameEntry(game).questionCount).toBe(2);
  });

  it('turns a server game into the detail view', () => {
    const detail = toGameDetail(
      buildLiveGame({
        winners_count: 2,
        questions: [
          {
            id: 1,
            question: 'س؟',
            question_en: 'Q?',
            sort_order: 0,
            options: [
              { id: 7, option: 'نعم', option_en: 'Yes', is_correct: true, sort_order: 0 },
              { id: 8, option: 'لا', is_correct: false, sort_order: 1 },
            ],
          },
        ],
      }),
      1,
    );
    expect(detail.voteSeconds).toBe(10);
    expect(detail.maxPlayerCount).toBeNull();
    expect(detail.winnerCount).toBe(2);
    expect(detail.deliveredPrizeCount).toBe(1);
    expect(detail.description).toBe('صوت مع الأغلبية');
    expect(detail.questions).toEqual([
      {
        id: '1',
        text: 'س؟',
        englishText: 'Q?',
        options: [
          { id: '7', text: 'نعم', englishText: 'Yes', voteCount: null },
          { id: '8', text: 'لا', englishText: '', voteCount: null },
        ],
      },
    ]);
  });

  it('reads a missing winner cap as unknown, since the server has stopped sending it', () => {
    const { max_winners: _cap, ...withoutCap } = buildLiveGame();

    expect(toGameEntry(withoutCap).prize.maxWinnerCount).toBeNull();
  });

  it('reads the player cap, which comes back as a string right after a save', () => {
    expect(toGameDetail(buildLiveGame({ max_players: '50' }), 0).maxPlayerCount).toBe(50);
  });

  it('sends no cap as null, so a cleared field clears the saved cap', () => {
    expect(toLiveGameBody({ ...DRAFT, maxPlayerCount: null }).max_players).toBeNull();
  });

  it('builds the body the server saves, always scheduled, with the start as the wall time of its own zone', () => {
    expect(toLiveGameBody(DRAFT)).toEqual({
      name: 'لعبة',
      description: null,
      starts_at: '2026-11-01 18:00:00',
      timezone: 'Asia/Damascus',
      answer_time_seconds: 10,
      status: 'scheduled',
      prize_type: 'voucher',
      prize_value: 1000,
      currency_code: 'SYP',
      max_winners: 3,
      max_players: 20,
      questions: [
        {
          question: 'سؤال؟',
          question_en: 'Question?',
          options: [
            { option: 'نعم', option_en: 'Yes', is_correct: true },
            { option: 'لا', option_en: 'No', is_correct: false },
          ],
        },
      ],
    });
  });

  it('sends the saved ids of questions and options, so the server edits them in place', () => {
    const body = toLiveGameBody({
      ...DRAFT,
      questions: [
        {
          id: '216',
          text: 'سؤال؟',
          englishText: 'Question?',
          options: ['نعم', 'لا'],
          englishOptions: ['Yes', 'No'],
          optionIds: ['438', '439'],
        },
        { text: 'جديد؟', englishText: 'New?', options: ['أ', 'ب'], englishOptions: ['A', 'B'] },
      ],
    });
    expect(body.questions).toEqual([
      {
        id: 216,
        question: 'سؤال؟',
        question_en: 'Question?',
        options: [
          { id: 438, option: 'نعم', option_en: 'Yes', is_correct: true },
          { id: 439, option: 'لا', option_en: 'No', is_correct: false },
        ],
      },
      {
        question: 'جديد؟',
        question_en: 'New?',
        options: [
          { option: 'أ', option_en: 'A', is_correct: true },
          { option: 'ب', option_en: 'B', is_correct: false },
        ],
      },
    ]);
  });
});
