/** What the "انضم إلينا كمقدم خدمة" screen shows: its title and the outside form it opens. */
export interface ProviderJoinPage {
  readonly title: string;
  /** Empty when the server keeps no English title. */
  readonly englishTitle: string;
  readonly registrationFormUrl: string;
}
