import { LiveUser } from './live-user';

interface LiveNamedRef {
  readonly id: number;
  readonly name: string;
}

/** GET /admin/users/{id}: the account plus what the user did in the app. Older replies send the account only. */
export interface LiveUserDetail extends LiveUser {
  readonly governorate?: LiveNamedRef | null;
  readonly stats?: {
    readonly searchCount: number;
    readonly viewedPlaceCount: number;
    readonly favoriteCount: number;
    readonly reviewCount: number;
  };
  readonly recentActivity?: readonly {
    readonly type: string;
    readonly text: string | null;
    readonly createdAt: string;
  }[];
  readonly favoritePlaces?: readonly {
    readonly id: number;
    readonly name: string;
    readonly favoritedAt: string;
  }[];
  readonly reviews?: readonly {
    readonly id: number;
    readonly place: LiveNamedRef | null;
    readonly rating: number;
    readonly comment: string | null;
    readonly createdAt: string;
  }[];
}
