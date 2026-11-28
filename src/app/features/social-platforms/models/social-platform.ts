/** One app a place or MapMob can have an account on, such as Instagram. */
export interface SocialPlatform {
  /** The word the server keeps on each link, such as `instagram`. */
  readonly key: string;
  readonly name: string;
  /** Empty when the platform has no English name. */
  readonly englishName: string;
  readonly iconUrl: string;
}
