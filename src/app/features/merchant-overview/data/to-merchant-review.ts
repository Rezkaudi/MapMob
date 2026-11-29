import { MerchantReview } from '../models/merchant-review';
import { LiveOwnerReview } from '../../../shared/data/live-owner-review';
import { ownerReviewAuthorOf } from '../../../shared/data/owner-review-author';

export function toMerchantReview(review: LiveOwnerReview): MerchantReview {
  return {
    id: String(review.id),
    authorName: ownerReviewAuthorOf(review).name,
    rating: review.rating ?? 0,
    comment: review.comment ?? '',
    createdAt: review.createdAt ?? review.created_at ?? '',
  };
}
