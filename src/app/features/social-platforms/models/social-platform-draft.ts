/** What the "إضافة وسيلة تواصل جديدة" dialog sends. */
export interface SocialPlatformDraft {
  readonly name: string;
  readonly englishName: string;
  readonly iconFile: File;
  /** The first link of the new account; the platform itself does not keep it. */
  readonly accountUrl: string;
}
