/** The terms and the privacy policy: a title and one rich text. */
export interface LegalPage {
  readonly title: string;
  /** Empty when the server keeps no English text. */
  readonly englishTitle: string;
  /** Rich text, as HTML. */
  readonly body: string;
  readonly englishBody: string;
}
