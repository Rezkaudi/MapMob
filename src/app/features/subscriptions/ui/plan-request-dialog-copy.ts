import { ConfirmActionCopy } from '../../../shared/ui/confirm-action-dialog/confirm-action-copy';
import { PlanRequest } from '../models/plan-request';

export function buildRequestApproveCopy(request: PlanRequest): ConfirmActionCopy {
  return {
    title: 'قبول طلب الباقة',
    question: `هل تريد نقل "${request.storeName}" إلى باقة "${request.planName}"؟`,
    detail: 'يبدأ الاشتراك الجديد الآن ويصل إشعار للتاجر.',
    confirmLabel: 'قبول الطلب',
    tone: 'success',
  };
}

export function buildRequestRejectCopy(request: PlanRequest): ConfirmActionCopy {
  return {
    title: 'رفض طلب الباقة',
    question: `هل تريد رفض طلب "${request.storeName}" للانتقال إلى باقة "${request.planName}"؟`,
    detail: 'يبقى المتجر على باقته الحالية ويصل إشعار بالرفض للتاجر.',
    confirmLabel: 'رفض الطلب',
    tone: 'danger',
  };
}
