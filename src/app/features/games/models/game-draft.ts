import { GamePrize } from './game-prize';

export interface GameQuestionDraft {
  /** Missing on a question added in the form; the server keeps a saved question only when its id comes back. */
  readonly id?: string;
  readonly text: string;
  readonly englishText: string;
  readonly options: readonly string[];
  /** In the order of `options`. */
  readonly englishOptions: readonly string[];
  /** In the order of `options`. */
  readonly optionIds?: readonly string[];
}

/** What the add and edit pages send. */
export interface GameDraft {
  readonly name: string;
  readonly description: string | null;
  /** ISO moment with the offset of `timeZone`. */
  readonly startsAt: string;
  readonly timeZone: string;
  readonly voteSeconds: number;
  /** null = no cap. */
  readonly maxPlayerCount: number | null;
  readonly questions: readonly GameQuestionDraft[];
  readonly prize: GamePrize;
}
