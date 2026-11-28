import { GameOption } from './game-option';

export interface GameQuestion {
  readonly id: string;
  readonly text: string;
  /** Empty when the server keeps no English text. */
  readonly englishText: string;
  /** Always two: the first and the second choice. */
  readonly options: readonly GameOption[];
}
