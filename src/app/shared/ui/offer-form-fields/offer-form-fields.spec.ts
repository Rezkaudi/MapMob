import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createOfferFieldsFormGroup } from '../../forms/offer-form-controls';
import { OfferItem } from '../../models/offer-item';
import { UploadedImage } from '../image-upload-field/uploaded-image';
import { OfferFormFields } from './offer-form-fields';
import { MERCHANT_OFFER_LANGUAGE_COPY } from './offer-language-copy';

const ITEMS: readonly OfferItem[] = [
  { id: 'product-1', name: 'شامبو 1', price: 200, currency: 'SYP' },
  { id: 'product-2', name: 'بلسم', price: 150, currency: 'SYP' },
];

@Component({
  imports: [OfferFormFields],
  template: `
    <app-offer-form-fields
      [form]="form"
      [items]="items"
      [image]="image()"
      (imageChange)="image.set($event)"
    >
      <p offerPlaceField data-testid="place-field">المتجر</p>
      <p offerCategoryField data-testid="category-field">الصنف</p>
    </app-offer-form-fields>
  `,
})
class HostComponent {
  readonly form = createOfferFieldsFormGroup();
  readonly items = ITEMS;
  readonly image = signal<UploadedImage | null>(null);
}

@Component({
  imports: [OfferFormFields],
  template: ` <app-offer-form-fields [form]="form" [items]="items" [languageCopy]="copy" /> `,
})
class MerchantHostComponent {
  readonly form = createOfferFieldsFormGroup(true);
  readonly items = ITEMS;
  readonly copy = MERCHANT_OFFER_LANGUAGE_COPY;
}

function render() {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const element = fixture.nativeElement as HTMLElement;
  return { fixture, element, form: fixture.componentInstance.form };
}

function labels(element: HTMLElement): string[] {
  return [...element.querySelectorAll('app-form-field > div > div:first-child label')].map(
    (label) => label.firstChild?.textContent?.trim() ?? '',
  );
}

describe('OfferFormFields', () => {
  it('lets go of the discount box on a wheel turn, so scrolling cannot change the number', () => {
    const { element } = render();
    document.body.append(element);
    const discount = element.querySelector('#offer-discount') as HTMLInputElement;
    discount.focus();

    discount.dispatchEvent(new WheelEvent('wheel'));

    expect(document.activeElement).not.toBe(discount);
  });

  it('lays the admin fields out in the frame order: names, place and discount, category and status', () => {
    const { element } = render();
    const grid = element.querySelector('[data-role="offer-fields"]') as HTMLElement;

    expect(labels(element)).toEqual([
      'اسم العرض بالعربي',
      'اسم العرض بالانكليزي',
      'قيمة الخصم',
      'حالة العرض',
      'مدة العرض',
      'وصف العرض بالعربي',
      'وصف العرض بالانكليزي',
      'نطاق العرض',
      'صورة العرض',
    ]);
    expect(
      [...grid.children].slice(0, 6).map((child) => child.getAttribute('data-testid') ?? child.id),
    ).toEqual(['', '', 'place-field', '', 'category-field', '']);
    expect(element.querySelector('#offer-english-title')?.getAttribute('dir')).toBe('ltr');
  });

  it('puts the admin frame placeholders in the English boxes', () => {
    const { element } = render();
    const englishTitle = element.querySelector('#offer-english-title') as HTMLInputElement;
    const englishDescription = element.querySelector(
      '#offer-english-description',
    ) as HTMLTextAreaElement;

    expect(englishTitle.placeholder).toBe('New offer');
    expect(englishDescription.placeholder).toBe('اكتب وصفاً موجزاً عن العرض بالانكليزي ...');
    expect(englishDescription.getAttribute('dir')).toBe('ltr');
    expect(englishDescription.classList).toContain('placeholder-shown:[direction:rtl]');
  });

  it('keeps the merchant English placeholders in English, read left to right', () => {
    const fixture = TestBed.createComponent(MerchantHostComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const englishDescription = element.querySelector(
      '#offer-english-description',
    ) as HTMLTextAreaElement;

    expect((element.querySelector('#offer-english-title') as HTMLInputElement).placeholder).toBe(
      '30% off all products',
    );
    expect(englishDescription.placeholder).toBe('Write a short description of the offer...');
    expect(englishDescription.classList).not.toContain('placeholder-shown:[direction:rtl]');
  });

  it('gives the merchant both names required, discount and status, then both descriptions', () => {
    const fixture = TestBed.createComponent(MerchantHostComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(labels(element)).toEqual([
      'اسم العرض عربي',
      'اسم العرض انكليزي',
      'قيمة الخصم',
      'حالة العرض',
      'مدة العرض',
      'وصف العرض عربي',
      'وصف العرض انكليزي',
      'نطاق العرض',
      'صورة العرض',
    ]);
    fixture.componentInstance.form.markAllAsTouched();
    fixture.detectChanges();
    expect(element.textContent).toContain('اكتب اسم العرض بالانكليزي');
  });

  it('writes what is typed and picked into the form', () => {
    const { fixture, element, form } = render();
    const title = element.querySelector('#offer-title') as HTMLInputElement;
    title.value = 'خصم الشتاء';
    title.dispatchEvent(new Event('input'));
    const englishTitle = element.querySelector('#offer-english-title') as HTMLInputElement;
    englishTitle.value = 'Winter sale';
    englishTitle.dispatchEvent(new Event('input'));
    const status = element.querySelector('#offer-status') as HTMLSelectElement;
    status.value = 'paused';
    status.dispatchEvent(new Event('change'));
    const from = element.querySelector('input[aria-label="تاريخ بداية العرض"]') as HTMLInputElement;
    from.value = '2026-09-01';
    from.dispatchEvent(new Event('change'));
    (element.querySelectorAll('app-offer-scope-picker [role="radio"]')[1] as HTMLElement).click();
    fixture.detectChanges();
    (element.querySelector('app-offer-item-picker li input') as HTMLInputElement).click();

    expect(form.getRawValue()).toMatchObject({
      title: 'خصم الشتاء',
      englishTitle: 'Winter sale',
      status: 'paused',
      startsOn: '2026-09-01',
      scope: 'selectedItems',
      itemIds: ['product-1'],
    });
  });

  it('shows what is missing once the form is marked touched from outside', () => {
    const { fixture, element, form } = render();

    form.markAllAsTouched();
    fixture.detectChanges();

    expect(element.textContent).toContain('اكتب اسم العرض');
    expect(element.textContent).toContain('اختر تاريخ بداية العرض وتاريخ انتهائه');
  });

  it('shows a value put in by the page, as when an offer opens for editing', () => {
    const { fixture, element, form } = render();

    form.patchValue({ title: 'خصم الخريف', endsOn: '2026-10-01' });
    fixture.detectChanges();

    expect((element.querySelector('#offer-title') as HTMLInputElement).value).toBe('خصم الخريف');
    expect(
      (element.querySelector('input[aria-label="تاريخ انتهاء العرض"]') as HTMLInputElement).value,
    ).toBe('2026-10-01');
  });
});
