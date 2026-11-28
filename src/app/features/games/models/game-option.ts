export interface GameOption {
  readonly id: string;
  readonly text: string;
  /** Empty when the server keeps no English text. */
  readonly englishText: string;
  /** `null` until the game has finished. */
  readonly voteCount: number | null;
}
