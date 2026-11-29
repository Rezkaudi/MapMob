import { Credentials } from '../../auth/models/credentials';
import { PhoneCredentials } from './phone-credentials';

/** `POST /owner/auth/login` takes an email or a phone with the password. */
export type MerchantCredentials = Credentials | PhoneCredentials;

export function isPhoneCredentials(
  credentials: MerchantCredentials,
): credentials is PhoneCredentials {
  return 'phone' in credentials;
}
