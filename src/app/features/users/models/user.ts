import { UserAccountType } from './user-account-type';
import { UserDeletion } from './user-deletion';
import { UserStatus } from './user-status';

export interface AppUser {
  readonly id: string;
  readonly name: string;
  readonly email: string | null;
  readonly phone: string | null;
  readonly accountType: UserAccountType;
  readonly governorateName: string;
  readonly registeredAt: string;
  readonly lastActiveAt: string;
  readonly status: UserStatus;
  /** Set only when the account is deleted. */
  readonly deletion: UserDeletion | null;
}
