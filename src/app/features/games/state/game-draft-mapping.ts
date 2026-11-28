import { GameDetail } from '../models/game-detail';
import { GameDraft, GameQuestionDraft } from '../models/game-draft';
import { DEFAULT_GAME_TIME_ZONE, GAME_TIME_ZONES } from '../models/game-time-zone';
import { toGameStartsAt, toZonedSchedule } from './game-schedule-text';
import { GameFormValue } from './game-form-group';

function offsetOf(timeZone: string): string {
  return (GAME_TIME_ZONES.find((zone) => zone.id === timeZone) ?? DEFAULT_GAME_TIME_ZONE).utcOffset;
}

type GameQuestionValue = GameFormValue['questions'][number];

function toQuestionDraft(question: GameQuestionValue): GameQuestionDraft {
  const draft = {
    text: question.text.trim(),
    englishText: question.englishText.trim(),
    options: [question.firstOption.trim(), question.secondOption.trim()],
    englishOptions: [question.firstEnglishOption.trim(), question.secondEnglishOption.trim()],
  };
  if (question.id === null) {
    return draft;
  }
  const optionIds = [question.firstOptionId, question.secondOptionId];
  return optionIds.every((id) => id !== null)
    ? { id: question.id, ...draft, optionIds }
    : { id: question.id, ...draft };
}

export function toGameDraft(value: GameFormValue): GameDraft {
  const description = value.description.trim();
  return {
    name: value.name.trim(),
    description: description || null,
    startsAt: toGameStartsAt(value.startsOn, value.startTime, offsetOf(value.timeZone)),
    timeZone: value.timeZone,
    voteSeconds: Number(value.voteSeconds),
    maxPlayerCount: value.maxPlayerCount === null ? null : Number(value.maxPlayerCount),
    questions: value.questions.map(toQuestionDraft),
    prize: {
      kind: value.prizeKind,
      value: { amount: Number(value.prizeAmount), currency: value.currency },
      sponsorName: value.prizeKind === 'voucher' ? value.sponsorName.trim() : null,
      maxWinnerCount: Number(value.maxWinnerCount),
    },
  };
}

export function toGameFormValue(detail: GameDetail): GameFormValue {
  const { day, time } = toZonedSchedule(detail.startsAt, detail.timeZone);
  return {
    name: detail.name,
    description: detail.description ?? '',
    startsOn: day,
    startTime: time,
    timeZone: detail.timeZone,
    voteSeconds: detail.voteSeconds,
    maxPlayerCount: detail.maxPlayerCount,
    questions: detail.questions.map((question) => ({
      id: question.id,
      text: question.text,
      englishText: question.englishText,
      firstOption: question.options[0]?.text ?? '',
      firstEnglishOption: question.options[0]?.englishText ?? '',
      firstOptionId: question.options[0]?.id ?? null,
      secondOption: question.options[1]?.text ?? '',
      secondEnglishOption: question.options[1]?.englishText ?? '',
      secondOptionId: question.options[1]?.id ?? null,
    })),
    prizeKind: detail.prize.kind,
    currency: detail.prize.value.currency,
    prizeAmount: detail.prize.value.amount,
    sponsorName: detail.prize.sponsorName ?? '',
    maxWinnerCount: detail.prize.maxWinnerCount,
  };
}
