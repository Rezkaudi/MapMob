import { ownerReviewAuthorOf } from './owner-review-author';

const BASE_REVIEW = { id: 7, rating: 4 };

describe('ownerReviewAuthorOf', () => {
  it('reads the reviewer the server sends today', () => {
    const author = ownerReviewAuthorOf({ ...BASE_REVIEW, reviewer: { id: 173, name: 'سارة' } });

    expect(author).toEqual({ id: '173', name: 'سارة' });
  });

  it('still reads the older user and author shapes', () => {
    expect(ownerReviewAuthorOf({ ...BASE_REVIEW, user: { id: 3, name: 'ليلى' } })).toEqual({
      id: '3',
      name: 'ليلى',
    });
    expect(ownerReviewAuthorOf({ ...BASE_REVIEW, author: { id: 4, name: 'رامي' } })).toEqual({
      id: '4',
      name: 'رامي',
    });
  });

  it('falls back to a bare name, then to empty', () => {
    expect(ownerReviewAuthorOf({ ...BASE_REVIEW, authorName: 'هدى' })).toEqual({
      id: '',
      name: 'هدى',
    });
    expect(ownerReviewAuthorOf(BASE_REVIEW)).toEqual({ id: '', name: '' });
  });
});
