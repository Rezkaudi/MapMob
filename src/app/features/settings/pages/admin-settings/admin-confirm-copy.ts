import { ConfirmAction } from '../../../../shared/models/confirm-action';
import { ConfirmActionCopy } from '../../../../shared/ui/confirm-action-dialog/confirm-action-copy';
import { DashboardAdmin } from '../../models/dashboard-admin';

interface AdminActionNotice {
  readonly title: string;
  readonly message: string;
}

export const ADMIN_ACTION_NOTICES: Record<ConfirmAction, AdminActionNotice> = {
  activate: {
    title: 'تم تفعيل المشرف',
    message: 'أصبح بإمكان المشرف الدخول إلى لوحة التحكم.',
  },
  suspend: {
    title: 'تم تعطيل المشرف',
    message: 'لن يتمكن المشرف من الدخول حتى تعيد تفعيله.',
  },
  delete: { title: 'تم حذف المشرف', message: 'لم يعد للمشرف حساب في لوحة التحكم.' },
};

export const ADMIN_ACTION_ERROR_TITLE = 'تعذر تنفيذ الإجراء';

/** "تعطيل" matches the "معطل" status pill of the row. */
export function buildAdminConfirmCopy(
  action: ConfirmAction,
  { fullName }: DashboardAdmin,
): ConfirmActionCopy {
  if (action === 'activate') {
    return {
      title: 'تفعيل المشرف',
      question: `هل تريد تفعيل حساب ${fullName}؟`,
      detail: 'سيتمكن المشرف من الدخول إلى لوحة التحكم من جديد.',
      confirmLabel: 'تفعيل المشرف',
      tone: 'success',
    };
  }
  if (action === 'suspend') {
    return {
      title: 'تعطيل المشرف',
      question: `هل أنت متأكد من تعطيل حساب ${fullName}؟`,
      detail: 'لن يتمكن المشرف من الدخول إلى لوحة التحكم حتى تتم إعادة تفعيله.',
      confirmLabel: 'تعطيل المشرف',
      tone: 'danger',
    };
  }
  return {
    title: 'حذف المشرف',
    question: `هل أنت متأكد من حذف حساب ${fullName}؟`,
    detail: 'سيتم حذف حساب المشرف نهائياً، ولا يمكن التراجع عن ذلك.',
    confirmLabel: 'حذف المشرف',
    tone: 'danger',
  };
}
