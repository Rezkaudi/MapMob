import { LiveOwnerReview } from './live-owner-review';

export interface OwnerReviewAuthor {
  readonly id: string;
  readonly name: string;
}

/** Who wrote a review on the /owner routes; the server calls them `reviewer`, older rows `user` or `author`. */
export function ownerReviewAuthorOf(review: LiveOwnerReview): OwnerReviewAuthor {
  const person = review.reviewer ?? review.user ?? review.author;
  return {
    id: String(person?.id ?? ''),
    name: person?.name ?? review.authorName ?? review.userName ?? '',
  };
}
