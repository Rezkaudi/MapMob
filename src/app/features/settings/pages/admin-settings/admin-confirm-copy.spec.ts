import { buildDashboardAdmin } from '../../testing/settings-fixture';
import { ADMIN_ACTION_NOTICES, buildAdminConfirmCopy } from './admin-confirm-copy';

describe('buildAdminConfirmCopy', () => {
  const admin = buildDashboardAdmin({ fullName: 'مريم محمد' });

  it('names the admin in every question, with the tone of the action', () => {
    expect(
      (['activate', 'suspend', 'delete'] as const).map((action) => {
        const copy = buildAdminConfirmCopy(action, admin);
        return [copy.title, copy.question, copy.confirmLabel, copy.tone];
      }),
    ).toEqual([
      ['تفعيل المشرف', 'هل تريد تفعيل حساب مريم محمد؟', 'تفعيل المشرف', 'success'],
      ['تعطيل المشرف', 'هل أنت متأكد من تعطيل حساب مريم محمد؟', 'تعطيل المشرف', 'danger'],
      ['حذف المشرف', 'هل أنت متأكد من حذف حساب مريم محمد؟', 'حذف المشرف', 'danger'],
    ]);
  });

  it('titles the notice after each action', () => {
    expect(Object.values(ADMIN_ACTION_NOTICES).map((notice) => notice.title)).toEqual([
      'تم تفعيل المشرف',
      'تم تعطيل المشرف',
      'تم حذف المشرف',
    ]);
  });
});
