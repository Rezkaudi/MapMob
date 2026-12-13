import { PlanRequestKind } from './plan-request-kind';
import { PlanRequestStatus } from './plan-request-status';

export const PLAN_REQUEST_STATUS_LABEL: Record<PlanRequestStatus, string> = {
  pending: 'قيد المراجعة',
  approved: 'مقبول',
  rejected: 'مرفوض',
};

export const PLAN_REQUEST_KIND_LABEL: Record<PlanRequestKind, string> = {
  upgrade: 'ترقية',
  downgrade: 'تخفيض',
  renewal: 'تجديد',
};
