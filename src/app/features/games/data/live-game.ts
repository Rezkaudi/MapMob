import { LivePrize } from './live-prize';

export type LiveGameStatus = 'draft' | 'scheduled' | 'active' | 'completed';

export interface LiveGameOption {
  readonly id: number;
  readonly option: string;
  /** Not kept by the server yet: the choice in English. */
  readonly option_en?: string | null;
  readonly is_correct: boolean;
  readonly sort_order: number;
}

export interface LiveGameQuestion {
  readonly id: number;
  readonly question: string;
  /** Not kept by the server yet: the question in English. */
  readonly question_en?: string | null;
  readonly sort_order: number;
  readonly options: readonly LiveGameOption[];
}

/** A game as `/admin/games` sends it; numbers may come back as strings right after a save. */
export interface LiveGame {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  /** ISO moment with the offset of `timezone`. */
  readonly starts_at: string;
  readonly ends_at: string | null;
  readonly timezone: string;
  readonly answer_time_seconds: number | string;
  readonly status: LiveGameStatus;
  /** Asked of the server; missing today. */
  readonly deliveredPrizeCount?: number;
  readonly prize: LivePrize;
  /** Left out by the server since 2026-11-04. */
  readonly max_winners?: number | string;
  readonly max_players: number | string | null;
  /** The list sends a count; the detail sends the questions. */
  readonly questions_count?: number;
  readonly questions?: readonly LiveGameQuestion[];
  readonly winners_count?: number;
}
