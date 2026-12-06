import { ConfirmActionCopy } from '../../../../shared/ui/confirm-action-dialog/confirm-action-copy';

export const PAYMENT_METHOD_DELETE_COPY: ConfirmActionCopy = {
  title: 'حذف بوابة الدفع؟',
  question: 'هل أنت متأكد من حذف بوابة الدفع هذه؟',
  detail: 'لا يمكن التراجع عن هذا الإجراء، ولن تظهر هذه الوسيلة للتجار عند الدفع.',
  confirmLabel: 'حذف البوابة',
  tone: 'danger',
};

export const PAYMENT_METHOD_SAVED_TITLES = {
  add: 'تمت إضافة بوابة الدفع',
  edit: 'تم تحديث بوابة الدفع',
  delete: 'تم حذف بوابة الدفع',
};

export const PAYMENT_METHOD_SAVED_MESSAGE = 'تظهر وسائل الدفع بحالتها الجديدة للتجار عند الدفع.';
