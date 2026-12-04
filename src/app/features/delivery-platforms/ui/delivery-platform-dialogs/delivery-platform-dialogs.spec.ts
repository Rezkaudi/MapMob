import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DeliveryPlatformRepository } from '../../data/delivery-platform.repository';
import { CrudDialogRequest } from '../../../../shared/state/crud-dialog-request';
import { DeliveryPlatformEntry } from '../../models/delivery-platform-entry';
import { buildDeliveryPlatform } from '../../testing/delivery-platform-fixture';
import { DeliveryPlatformDialogs } from './delivery-platform-dialogs';

const MAKKOUK = buildDeliveryPlatform({ name: 'شركة مكوك', companyId: '12', sortOrder: 3 });
const TALABAT = buildDeliveryPlatform();

function render(request: CrudDialogRequest<DeliveryPlatformEntry> | null) {
  TestBed.configureTestingModule({
    providers: [
      {
        provide: DeliveryPlatformRepository,
        useValue: {
          getDeliveryCompanies: () =>
            of({
              isCategoryMissing: false,
              companies: [{ id: '12', name: 'شركة مكوك', logoUrl: null }],
            }),
        },
      },
    ],
  });
  const fixture = TestBed.createComponent(DeliveryPlatformDialogs);
  fixture.componentRef.setInput('request', request);
  fixture.componentRef.setInput('suggestedSortOrder', 8);
  fixture.detectChanges();
  return fixture;
}

describe('DeliveryPlatformDialogs', () => {
  it('shows nothing without a request', () => {
    expect((render(null).nativeElement as HTMLElement).children).toHaveLength(0);
  });

  it('opens an add dialog with no company picked', () => {
    const element = render({ type: 'form', mode: 'create', entry: null })
      .nativeElement as HTMLElement;

    expect(element.textContent).toContain('إضافة منصة طلبات جديدة');
    expect(
      (element.querySelector('[data-testid="platform-company"]') as HTMLSelectElement).value,
    ).toBe('');
  });

  it('opens the edit dialog on the saved platform, its company named', () => {
    const element = render({ type: 'form', mode: 'edit', entry: MAKKOUK })
      .nativeElement as HTMLElement;
    const company = element.querySelector('[data-testid="platform-company"]') as HTMLSelectElement;

    expect(company.selectedOptions[0].textContent?.trim()).toBe('شركة مكوك');
    expect(
      (element.querySelector('[data-testid="platform-sort-order"]') as HTMLInputElement).value,
    ).toBe('3');
  });

  it('asks before switching a platform off', () => {
    const element = render({ type: 'confirm', action: 'suspend', entry: TALABAT })
      .nativeElement as HTMLElement;

    expect(element.textContent).toContain('هل أنت متأكد من تعطيل منصة طلبات؟');
  });
});
