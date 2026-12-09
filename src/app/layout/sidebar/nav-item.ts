export interface NavItem {
  readonly label: string;
  readonly route: string;
  /** Matches a file in `public/assets/icons`. */
  readonly icon: string;
  /** The server permission that opens the page; none means every admin may open it. */
  readonly requiredGrant?: string;
}
