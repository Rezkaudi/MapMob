import { UserDeleter } from './user-deleter';

export interface UserDeletion {
  readonly deletedAt: string;
  /** null for accounts deleted before the server recorded who did it. */
  readonly deletedBy: UserDeleter | null;
}
