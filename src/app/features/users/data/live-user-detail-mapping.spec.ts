import { LiveUserDetail } from './live-user-detail';
import { toUserDetail } from './live-user-detail-mapping';
import { toAppUser } from './live-user-mapping';

const LIVE_USER_DETAIL: LiveUserDetail = {
  id: 163,
  name: 'Retest Owner c',
  email: 'c@example.com',
  phone: '0999000133',
  status: 'active',
  lastActiveAt: '2026-11-28T05:00:25.000000Z',
  email_verified_at: '2026-11-28T04:50:00.000000Z',
  created_at: '2026-11-28T04:43:12.000000Z',
  governorate: { id: 6, name: 'طرطوس' },
  stats: { searchCount: 1, viewedPlaceCount: 0, favoriteCount: 1, reviewCount: 1 },
  recentActivity: [
    { type: 'search', text: 'حملة الصيف', createdAt: '2026-11-28T05:00:25.000000Z' },
    { type: 'view', text: 'صيدلية جوانا', createdAt: '2026-11-28T04:59:00.000000Z' },
  ],
  favoritePlaces: [{ id: 155, name: 'صيدلية جوانا', favoritedAt: '2026-11-12T08:08:24.000000Z' }],
  reviews: [
    {
      id: 36,
      place: { id: 100, name: 'Demo Store' },
      rating: 2,
      comment: null,
      createdAt: '2026-11-12T09:12:54.000000Z',
    },
  ],
};

describe('toUserDetail', () => {
  it('reads the stats, favourites and reviews the server sends', () => {
    const detail = toUserDetail(LIVE_USER_DETAIL);

    expect(detail.stats).toEqual({
      searchCount: 1,
      viewedPlaceCount: 0,
      favoritePlaceCount: 1,
      reviewCount: 1,
    });
    expect(detail.favoritePlaces).toEqual([
      {
        id: '155',
        placeName: 'صيدلية جوانا',
        placeKind: 'other',
        categoryName: '',
        governorateName: '',
        savedAt: '2026-11-12T08:08:24.000000Z',
      },
    ]);
    expect(detail.reviews).toEqual([
      {
        id: '36',
        placeName: 'Demo Store',
        categoryName: '',
        locationName: '',
        rating: 2,
        comment: '',
        reviewedAt: '2026-11-12T09:12:54.000000Z',
      },
    ]);
  });

  it('keeps only the activity kinds the page knows, with the text as the description', () => {
    expect(toUserDetail(LIVE_USER_DETAIL).activities).toEqual([
      {
        id: 'search-2026-11-28T05:00:25.000000Z',
        type: 'search',
        description: 'حملة الصيف',
        occurredAt: '2026-11-28T05:00:25.000000Z',
      },
    ]);
  });

  it('names the governorate from the detail when the list name is missing', () => {
    expect(toUserDetail(LIVE_USER_DETAIL).user.governorateName).toBe('طرطوس');
  });

  it('opens an empty page when the server sends the account only', () => {
    const accountOnly: LiveUserDetail = {
      id: 11,
      name: 'mohamad',
      email: null,
      phone: null,
      status: 'active',
      lastActiveAt: null,
      created_at: '2026-09-29T18:53:05.000000Z',
    };

    expect(toUserDetail(accountOnly)).toEqual({
      user: toAppUser(accountOnly),
      stats: { searchCount: 0, viewedPlaceCount: 0, favoritePlaceCount: 0, reviewCount: 0 },
      activities: [],
      favoritePlaces: [],
      reviews: [],
    });
  });
});
