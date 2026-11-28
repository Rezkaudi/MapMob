/** A platform added to a page: its key and the first link typed for it. */
export interface SocialPlatformAddition {
  readonly platformKey: string;
  /** Empty when an existing platform was picked; the dialog's account link otherwise. */
  readonly firstUrl: string;
}
