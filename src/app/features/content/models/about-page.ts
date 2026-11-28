/** What the "عن التطبيق" screen shows. */
export interface AboutPage {
  readonly title: string;
  /** Empty when the server keeps no English text. */
  readonly englishTitle: string;
  readonly bannerUrl: string | null;
  /** Rich text, as HTML. */
  readonly summary: string;
  readonly englishSummary: string;
  readonly phone: string;
  readonly email: string;
  readonly address: string;
  readonly englishAddress: string;
}
