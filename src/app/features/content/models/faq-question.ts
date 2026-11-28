export interface FaqQuestion {
  readonly id: string;
  readonly question: string;
  /** Empty when the server keeps no English text. */
  readonly englishQuestion: string;
  readonly answer: string;
  readonly englishAnswer: string;
}
