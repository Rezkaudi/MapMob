export interface LivePlaceSocialLink {
  readonly platform: string;
  /** page, post or story; older rows may carry another word or none. */
  readonly type?: string | null;
  readonly url: string;
  readonly sortOrder?: number | null;
}
