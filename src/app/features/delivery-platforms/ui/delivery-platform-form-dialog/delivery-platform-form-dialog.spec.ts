import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { tryEveryWayOut } from '../../../../shared/testing/try-every-way-out';
import { DeliveryPlatformRepository } from '../../data/delivery-platform.repository';
import { DeliveryCompanyChoices } from '../../models/delivery-company-choices';
import { DeliveryPlatformDraft } from '../../models/delivery-platform-draft';
import { DeliveryPlatformFormDialog } from './delivery-platform-form-dialog';

const COMPANIES: DeliveryCompanyChoices = {
  isCategoryMissing: false,
  companies: [
    { id: '12', name: 'شركة مكوك', logoUrl: null },
    { id: '14', name: 'شركة السريع', logoUrl: null },
  ],
};

function render(
  inputs: Record<string, unknown> = {},
  companies: () => Observable<DeliveryCompanyChoices> = () => of(COMPANIES),
) {
  TestBed.configureTestingModule({
    providers: [
      { provide: DeliveryPlatformRepository, useValue: { getDeliveryCompanies: companies } },
    ],
  });
  const fixture = TestBed.createComponent(DeliveryPlatformFormDialog);
  fixture.componentRef.setInput('mode', 'create');
  fixture.componentRef.setInput('initialDraft', null);
  fixture.componentRef.setInput('suggestedSortOrder', 8);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  fixture.detectChanges();
  return fixture;
}

function field(fixture: ReturnType<typeof render>, testId: string) {
  return (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`) as
    HTMLInputElement | HTMLSelectElement;
}

function choose(fixture: ReturnType<typeof render>, testId: string, value: string): void {
  const input = field(fixture, testId);
  input.value = value;
  input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
  fixture.detectChanges();
}

function labelsOf(element: HTMLElement): string[] {
  return Array.from(
    element.querySelectorAll('app-field-label label > span:first-child'),
    (label) => label.textContent?.trim() ?? '',
  );
}

function submit(fixture: ReturnType<typeof render>): void {
  (field(fixture, 'submit-platform') as unknown as HTMLButtonElement).click();
  fixture.detectChanges();
}

function sent(fixture: ReturnType<typeof render>): DeliveryPlatformDraft[] {
  const drafts: DeliveryPlatformDraft[] = [];
  fixture.componentInstance.submitted.subscribe((draft) => drafts.push(draft));
  return drafts;
}

describe('DeliveryPlatformFormDialog', () => {
  it('asks for the company, then the position and the status, as the design does', () => {
    const element = render().nativeElement as HTMLElement;

    expect(element.textContent).toContain('إضافة منصة طلبات جديدة');
    expect(labelsOf(element)).toEqual([
      'اختيار الشركة',
      'ترتيب الظهور في القوائم',
      'حالة المنصة الفورية',
    ]);
    expect(element.querySelector('[data-testid="platform-name"]')).toBeNull();
    expect(element.querySelector('app-platform-logo-field')).toBeNull();
  });

  it('offers the delivery companies under a prompt, and suggests the next position', () => {
    const fixture = render();
    const options = Array.from(
      (field(fixture, 'platform-company') as HTMLSelectElement).options,
      (option) => option.textContent?.trim(),
    );

    expect(options).toEqual(['اختر الشركة', 'شركة مكوك', 'شركة السريع']);
    expect((field(fixture, 'platform-sort-order') as HTMLInputElement).placeholder).toBe('8');
  });

  it('asks for a company instead of saving without one', () => {
    const fixture = render();
    const drafts = sent(fixture);

    submit(fixture);

    expect(drafts).toEqual([]);
    expect(fixture.nativeElement.textContent).toContain('اختر شركة التوصيل');
  });

  it('sends the picked company with the switch and the suggested position', () => {
    const fixture = render();
    const drafts = sent(fixture);

    choose(fixture, 'platform-company', '14');
    choose(fixture, 'platform-status', 'suspended');
    submit(fixture);

    expect(drafts).toEqual([{ companyId: '14', status: 'suspended', sortOrder: 8 }]);
  });

  it('explains how to get a company when none can be picked', () => {
    const fixture = render({}, () => of({ isCategoryMissing: true, companies: [] }));

    expect(fixture.nativeElement.textContent).toContain('أنشئ تصنيفاً باسم «شركات توصيل»');
    expect((field(fixture, 'platform-company') as HTMLSelectElement).disabled).toBe(true);
  });

  it('opens an edit with the company shown but locked, and saves the rest', () => {
    const fixture = render({
      mode: 'edit',
      initialDraft: { companyId: '12', status: 'active', sortOrder: 3 },
      companyName: 'شركة مكوك',
    });
    const drafts = sent(fixture);
    const company = field(fixture, 'platform-company') as HTMLSelectElement;

    expect(company.disabled).toBe(true);
    expect(company.selectedOptions[0].textContent?.trim()).toBe('شركة مكوك');
    choose(fixture, 'platform-sort-order', '2');
    submit(fixture);

    expect(drafts).toEqual([{ companyId: '12', status: 'active', sortOrder: 2 }]);
  });

  it('puts cancel on the right of the blue button and reports it', () => {
    const fixture = render();
    let cancelCount = 0;
    fixture.componentInstance.cancelled.subscribe(() => cancelCount++);
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer') as HTMLElement;

    const buttons = Array.from(footer.querySelectorAll('button'), (button) =>
      button.textContent?.trim(),
    );
    expect(buttons).toEqual(['إلغاء', 'إضافة منصة']);
    (footer.querySelector('button') as HTMLButtonElement).click();

    expect(cancelCount).toBe(1);
  });

  it('holds the save while one is running', () => {
    const fixture = render({ isBusy: true });

    expect((field(fixture, 'submit-platform') as unknown as HTMLButtonElement).disabled).toBe(true);
  });
});

describe('DeliveryPlatformFormDialog while saving', () => {
  it('spins and cannot be closed until the save ends', () => {
    const fixture = render();
    const closes = vi.fn();
    fixture.componentInstance.cancelled.subscribe(closes);
    fixture.componentRef.setInput('isBusy', true);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('app-spinner')).not.toBeNull();
    tryEveryWayOut(element);

    expect(closes).not.toHaveBeenCalled();
  });
});
