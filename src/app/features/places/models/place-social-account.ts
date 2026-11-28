import { PlaceSocialLink } from './place-social-link';

/** One card of the "وسائل التواصل" section: a platform and the place's links on it. */
export interface PlaceSocialAccount {
  /** The `key` of a social platform, such as `instagram`. */
  readonly platformKey: string;
  readonly links: readonly PlaceSocialLink[];
}
