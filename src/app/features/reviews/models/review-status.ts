/** pending = waiting for an admin to approve it; the app shows only published reviews. */
export type ReviewStatus = 'pending' | 'published' | 'reported' | 'hidden';

/** A report is settled by accepting or rejecting it; nobody sets "reported" or "pending" by hand. */
export type ModeratedReviewStatus = Exclude<ReviewStatus, 'reported' | 'pending'>;

export const REVIEW_STATUS_LABEL: Record<ReviewStatus, string> = {
  pending: 'بانتظار الموافقة',
  published: 'منشور',
  reported: 'مبلغ عنه',
  hidden: 'مخفي',
};
