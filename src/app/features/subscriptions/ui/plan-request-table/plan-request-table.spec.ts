import { TestBed } from '@angular/core/testing';
import { PlanRequest } from '../../models/plan-request';
import { buildPlanRequest } from '../../testing/plan-request-samples';
import { PlanRequestTable } from './plan-request-table';

function render(entries: readonly PlanRequest[] = [buildPlanRequest('41')]) {
  const fixture = TestBed.createComponent(PlanRequestTable);
  fixture.componentRef.setInput('entries', entries);
  fixture.detectChanges();
  return fixture;
}

function host(fixture: ReturnType<typeof render>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function buttonLabelled(fixture: ReturnType<typeof render>, label: string): HTMLButtonElement {
  return Array.from(host(fixture).querySelectorAll('button')).find(
    (button) => button.textContent?.trim() === label,
  ) as HTMLButtonElement;
}

describe('PlanRequestTable', () => {
  it('heads the store, the asked plan, the kind, the day, the status and the action', () => {
    const headers = Array.from(host(render()).querySelectorAll('th'), (th) =>
      th.textContent?.trim(),
    );

    expect(headers).toEqual([
      'المتجر',
      'الباقة المطلوبة',
      'نوع الطلب',
      'تاريخ الطلب',
      'الحالة',
      'الإجراء',
    ]);
  });

  it('writes the store, the plan by its name, and the kind in Arabic', () => {
    const text = host(render([buildPlanRequest('41', { kind: 'downgrade' })])).textContent;

    expect(text).toContain('صيدلية غنى');
    expect(text).toContain('كاش');
    expect(text).toContain('تخفيض');
    expect(text).toContain('قيد المراجعة');
    expect(text).toContain('13 ديسمبر 2026');
  });

  it('sends the request out when the admin approves or rejects a waiting one', () => {
    const fixture = render();
    const approved: PlanRequest[] = [];
    const rejected: PlanRequest[] = [];
    fixture.componentInstance.approve.subscribe((request) => approved.push(request));
    fixture.componentInstance.reject.subscribe((request) => rejected.push(request));

    buttonLabelled(fixture, 'قبول').click();
    buttonLabelled(fixture, 'رفض').click();

    expect(approved.map((request) => request.id)).toEqual(['41']);
    expect(rejected.map((request) => request.id)).toEqual(['41']);
  });

  it('offers no decision on a request that is already decided', () => {
    const fixture = render([buildPlanRequest('43', { status: 'rejected' })]);

    expect(buttonLabelled(fixture, 'قبول')).toBeUndefined();
    expect(host(fixture).textContent).toContain('مرفوض');
  });

  it('shows the empty message when no request matches', () => {
    const fixture = TestBed.createComponent(PlanRequestTable);
    fixture.componentRef.setInput('entries', []);
    fixture.componentRef.setInput('hasNoResults', true);
    fixture.componentRef.setInput('emptyMessage', 'لا توجد طلبات قيد المراجعة');
    fixture.detectChanges();

    expect(host(fixture).textContent).toContain('لا توجد طلبات قيد المراجعة');
  });
});
