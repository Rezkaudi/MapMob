import { ContactSocialAccount } from './contact-social-account';

/** What the "تواصل معنا" screen shows. */
export interface ContactPage {
  readonly title: string;
  /** Empty when the server keeps no English text. */
  readonly englishTitle: string;
  readonly introduction: string;
  readonly englishIntroduction: string;
  readonly supportPhone: string;
  readonly supportEmail: string;
  /** In the order the page lists them. */
  readonly socialAccounts: readonly ContactSocialAccount[];
}
