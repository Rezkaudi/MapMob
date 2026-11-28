import { GameDetail } from '../models/game-detail';
import { GameDraft, GameQuestionDraft } from '../models/game-draft';
import { GameEntry } from '../models/game-entry';
import { GameQuestion } from '../models/game-question';
import { GameStatus } from '../models/game-status';
import { LiveGame, LiveGameQuestion, LiveGameStatus } from './live-game';
import { toServerMoment } from './live-game-moment';
import { toWonPrize } from './live-prize-mapping';

// The panel has no drafts; every game it saves waits for its start time.
const SAVED_GAME_STATUS: LiveGameStatus = 'scheduled';

// The server keeps no player count yet.
const UNKNOWN_PARTICIPANT_COUNT = 0;

// An old server draft has not run yet, so it reads as scheduled.
const GAME_STATUS_OF: Record<LiveGameStatus, GameStatus> = {
  draft: 'scheduled',
  scheduled: 'scheduled',
  active: 'active',
  completed: 'finished',
};

export function toGameEntry(game: LiveGame): GameEntry {
  return {
    id: String(game.id),
    name: game.name,
    // The server has no round number, so the id stands in for it.
    roundNumber: game.id,
    startsAt: game.starts_at,
    timeZone: game.timezone,
    questionCount: game.questions_count ?? game.questions?.length ?? 0,
    participantCount: UNKNOWN_PARTICIPANT_COUNT,
    prize: {
      ...toWonPrize(game.prize),
      maxWinnerCount: game.max_winners === undefined ? null : Number(game.max_winners),
    },
    status: GAME_STATUS_OF[game.status],
  };
}

function toGameQuestion(question: LiveGameQuestion): GameQuestion {
  return {
    id: String(question.id),
    text: question.question,
    englishText: question.question_en ?? '',
    options: question.options.map((option) => ({
      id: String(option.id),
      text: option.option,
      englishText: option.option_en ?? '',
      voteCount: null,
    })),
  };
}

export function toGameDetail(game: LiveGame, deliveredPrizeCount: number): GameDetail {
  return {
    ...toGameEntry(game),
    description: game.description,
    voteSeconds: Number(game.answer_time_seconds),
    maxPlayerCount: game.max_players === null ? null : Number(game.max_players),
    questions: (game.questions ?? []).map(toGameQuestion),
    winnerCount: game.winners_count ?? 0,
    deliveredPrizeCount,
  };
}

function withSavedId<T extends object>(body: T, id: string | undefined): T | (T & { id: number }) {
  return id === undefined ? body : { id: Number(id), ...body };
}

// The server wants one right answer per question; a majority game has none, so the first is marked.
function toLiveQuestionBody(question: GameQuestionDraft) {
  return withSavedId(
    {
      question: question.text,
      question_en: question.englishText,
      options: question.options.map((option, index) =>
        withSavedId(
          { option, option_en: question.englishOptions[index] ?? '', is_correct: index === 0 },
          question.optionIds?.[index],
        ),
      ),
    },
    question.id,
  );
}

export function toLiveGameBody(draft: GameDraft) {
  return {
    name: draft.name,
    description: draft.description,
    starts_at: toServerMoment(draft.startsAt),
    timezone: draft.timeZone,
    answer_time_seconds: draft.voteSeconds,
    status: SAVED_GAME_STATUS,
    prize_type: draft.prize.kind,
    prize_value: draft.prize.value.amount,
    currency_code: draft.prize.value.currency,
    max_winners: draft.prize.maxWinnerCount,
    max_players: draft.maxPlayerCount,
    questions: draft.questions.map(toLiveQuestionBody),
  };
}
