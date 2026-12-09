import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AdminsRepository } from '../../data/admins.repository';
import { RolesRepository } from '../../data/roles.repository';
import { buildAdminRole, buildDashboardAdmin } from '../../testing/settings-fixture';
import { AdminSettings } from './admin-settings';

function render() {
  TestBed.configureTestingModule({
    providers: [
      {
        provide: AdminsRepository,
        useValue: {
          getAdmins: () => of([buildDashboardAdmin()]),
          inviteAdmin: (invitation: { fullName: string; email: string; roleId: string }) =>
            of(buildDashboardAdmin({ id: 'admin-9', ...invitation, lastSignInOn: null })),
          changeAdminStatus: (id: string, status: 'active' | 'suspended') =>
            of(buildDashboardAdmin({ id, status })),
          deleteAdmin: () => of(undefined),
        },
      },
      { provide: RolesRepository, useValue: { getRoles: () => of([buildAdminRole()]) } },
    ],
  });
  const fixture = TestBed.createComponent(AdminSettings);
  fixture.detectChanges();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

function type(element: HTMLElement, id: string, value: string): void {
  const field = element.querySelector(`#${id}`) as HTMLInputElement;
  field.value = value;
  field.dispatchEvent(new Event('input'));
}

describe('AdminSettings', () => {
  it('heads the section with its own title and add button', () => {
    const { element } = render();

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('مشرفوا لوحة التحكم');
    expect(element.querySelector('app-settings-add-button')?.textContent?.trim()).toBe(
      'إضافة مشرف جديد',
    );
    expect(element.querySelectorAll('tbody tr')).toHaveLength(1);
  });

  it('invites an admin through the dialog and confirms it', async () => {
    const { fixture, element } = render();

    (element.querySelector('app-settings-add-button button') as HTMLButtonElement).click();
    fixture.detectChanges();
    type(element, 'admin-full-name', 'يوسف محمد');
    type(element, 'admin-email', 'yousef@mapmob.com');
    type(element, 'admin-password', 'Admin#2026x');
    (
      element.querySelector('app-admin-invite-dialog button[type="submit"]') as HTMLButtonElement
    ).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(element.querySelector('app-admin-invite-dialog')).toBeNull();
    expect(element.querySelectorAll('tbody tr')).toHaveLength(2);
    expect(element.querySelector('app-toast')?.textContent).toContain('تمت إضافة المشرف');
    expect(element.querySelector('app-toast')?.textContent).toContain(
      'يدخل المشرف ببريده وكلمة المرور التي كتبتها.',
    );
  });

  async function pickFromRowMenu(fixture: ReturnType<typeof render>['fixture'], label: string) {
    const element = fixture.nativeElement as HTMLElement;
    (element.querySelector('tbody app-row-actions-menu button') as HTMLButtonElement).click();
    fixture.detectChanges();
    const items = element.querySelectorAll<HTMLButtonElement>(
      '[data-testid="action-menu-panel"] button',
    );
    Array.from(items)
      .find((item) => item.textContent?.trim() === label)
      ?.click();
    fixture.detectChanges();
  }

  async function confirm(fixture: ReturnType<typeof render>['fixture']) {
    const element = fixture.nativeElement as HTMLElement;
    const buttons = element.querySelectorAll<HTMLButtonElement>('app-confirm-action-dialog button');
    Array.from(buttons)
      .find((button) => button.textContent?.includes('المشرف'))
      ?.click();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('asks before suspending an admin from the row menu, then shows the new status', async () => {
    const { fixture, element } = render();

    await pickFromRowMenu(fixture, 'تغيير الحالة');
    expect(element.querySelector('app-confirm-action-dialog')?.textContent).toContain(
      'هل أنت متأكد من تعطيل حساب مريم محمد؟',
    );
    await confirm(fixture);

    expect(element.querySelector('app-confirm-action-dialog')).toBeNull();
    expect(element.querySelector('tbody app-status-pill')?.textContent?.trim()).toBe('معطل');
    expect(element.querySelector('app-toast')?.textContent).toContain('تم تعطيل المشرف');
  });

  it('deletes an admin from the row menu once confirmed', async () => {
    const { fixture, element } = render();

    await pickFromRowMenu(fixture, 'حذف');
    await confirm(fixture);

    expect(element.textContent).toContain('لا يوجد مشرفون بعد');
    expect(element.querySelector('app-toast')?.textContent).toContain('تم حذف المشرف');
  });
});
