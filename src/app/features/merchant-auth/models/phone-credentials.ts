export interface PhoneCredentials {
  /** Local form, e.g. "0931234567", as merchant accounts store it. */
  readonly phone: string;
  readonly password: string;
}
