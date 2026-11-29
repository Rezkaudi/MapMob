import { LiveOwnerReview } from '../../../shared/data/live-owner-review';
import { ownerReviewAuthorOf } from '../../../shared/data/owner-review-author';
import { OwnerReview } from '../models/owner-review';
import { OwnerReviewReportStatus } from '../models/owner-review-report-status';

const REPORT_STATUSES: readonly OwnerReviewReportStatus[] = [
  'none',
  'pending',
  'accepted',
  'rejected',
];

export function toOwnerReview(review: LiveOwnerReview): OwnerReview {
  return {
    id: String(review.id),
    author: ownerReviewAuthorOf(review),
    rating: review.rating ?? null,
    comment: review.comment ?? '',
    createdAt: review.createdAt ?? review.created_at ?? '',
    reportStatus: reportStatusOf(review.reportStatus ?? review.report?.status),
  };
}

function reportStatusOf(status: string | null | undefined): OwnerReviewReportStatus {
  return REPORT_STATUSES.find((known) => known === status) ?? 'none';
}
