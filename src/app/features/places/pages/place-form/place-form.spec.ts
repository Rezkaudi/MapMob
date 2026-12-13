import { FakeSocialPlatformRepository } from '../../../social-platforms/testing/fake-social-platform.repository';
import { SocialPlatformRepository } from '../../../social-platforms/data/social-platform.repository';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { TestBed } from '@angular/core/testing';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { MediaPicker } from '../../../../shared/ui/media-picker/media-picker';
import { PlaceRepository } from '../../data/place.repository';
import { PLACE_FORM_CHOICES_FIXTURE } from '../../testing/place-form-choices-fixture';
import { PlaceDetail } from '../../models/place-detail';
import { PlaceFormChoices } from '../../models/place-form-choices';
import { PlaceSaveRequest } from '../../models/place-save-request';
import { createPlaceDetail } from '../../testing/place-detail-fixture';
import { PlaceForm } from './place-form';

const savedRequests: { id: string | null; request: PlaceSaveRequest }[] = [];

const CHOICES_WITH_SUB_CATEGORIES: PlaceFormChoices = {
  ...PLACE_FORM_CHOICES_FIXTURE,
  mainCategories: [
    { id: '8', name: 'صيدلية', subCategories: [{ id: '20', name: 'صيدلية ليلية' }] },
    { id: '9', name: 'مطعم', subCategories: [] },
  ],
};

function render(
  id: string | undefined = '',
  getPlace?: (id: string) => Observable<PlaceDetail>,
  choices: PlaceFormChoices = PLACE_FORM_CHOICES_FIXTURE,
  savePlace?: PlaceRepository['savePlace'],
) {
  TestBed.resetTestingModule();
  const repository: Partial<PlaceRepository> = {
    getPlace: getPlace ?? ((placeId) => of(createPlaceDetail({ id: placeId }))),
    getPlaceFormChoices: () => of(choices),
    savePlace:
      savePlace ??
      ((placeId, request) => {
        savedRequests.push({ id: placeId, request });
        return of(placeId ?? 'place-new');
      }),
  };
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      { provide: PlaceRepository, useValue: repository },
      { provide: SocialPlatformRepository, useClass: FakeSocialPlatformRepository },
    ],
  });
  const fixture = TestBed.createComponent(PlaceForm);
  fixture.componentRef.setInput('id', id);
  fixture.detectChanges();
  return fixture;
}

function fieldValue(fixture: ReturnType<typeof render>, selector: string): string {
  return (fixture.nativeElement.querySelector(selector) as HTMLInputElement).value;
}

function click(fixture: ReturnType<typeof render>, selector: string): void {
  (fixture.nativeElement.querySelector(selector) as HTMLElement).click();
  fixture.detectChanges();
}

function typeInto(fixture: ReturnType<typeof render>, testId: string, value: string): void {
  const field: HTMLInputElement = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);
  field.value = value;
  field.dispatchEvent(new Event('input'));
  fixture.detectChanges();
}

const REQUIRED_VALUES = {
  name: 'صيدلية الحياة',
  ownerPhone: '0955000000',
  ownerEmail: 'owner@example.com',
  ownerPassword: 'secret-123',
  mainCategory: 'صيدلية',
  city: 'الرياض',
  region: 'المركز',
  address: 'شارع الثورة',
  phone: '0955111111',
};

function fillRequiredFields(fixture: ReturnType<typeof render>): void {
  fixture.componentInstance['form'].patchValue(REQUIRED_VALUES);
  fixture.detectChanges();
}

function submit(fixture: ReturnType<typeof render>): void {
  const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
  form.dispatchEvent(new Event('submit'));
  fixture.detectChanges();
}

describe('PlaceForm', () => {
  it('renders the ten sections of the design, in its order', () => {
    const headings: HTMLElement[] = Array.from(
      render().nativeElement.querySelectorAll('app-form-section h2, app-form-section h3'),
    );

    expect(headings.map((heading) => heading.textContent?.trim())).toEqual([
      'المعلومات الأساسية',
      'معلومات حساب التاجر',
      'موقع المكان',
      'تفاصيل المكان',
      'وسائل التواصل',
      'منصات التوصيل',
      'أوقات العمل',
      'الباقة والحالة',
      'معرض الصور و الفيديوهات',
      'المنتجات والخدمات',
    ]);
  });

  it('counts the gallery against what the package allows', () => {
    const badges: HTMLElement[] = Array.from(
      render().nativeElement.querySelectorAll('app-package-quota-badge'),
    );

    expect(badges).toHaveLength(3);
    expect(badges[0].textContent).toContain('0 / 3 صور');
    expect(badges[1].textContent).toContain('0 / 1 فيديو');
    expect(badges[2].textContent).toContain('0 / 3 منتجات وخدمات');
  });

  it('titles itself "إضافة مكان جديد" when adding and "تعديل المكان" when editing', () => {
    expect(render().nativeElement.querySelector('h1').textContent.trim()).toBe('إضافة مكان جديد');
    // The add route binds no :id at all, so the input arrives undefined.
    expect(render(undefined).nativeElement.querySelector('h1').textContent.trim()).toBe(
      'إضافة مكان جديد',
    );
    expect(render('place-1').nativeElement.querySelector('h1').textContent.trim()).toBe(
      'تعديل المكان',
    );
  });

  it('shows save and cancel in the footer, with no draft button', () => {
    const text = render().nativeElement.textContent;

    expect(text).toContain('حفظ المكان');
    expect(text).not.toContain('حفظ كمسودة');
    expect(text).toContain('إلغاء');
  });

  it('runs the action bar as the frame reads it, left to right', () => {
    const actions: HTMLElement[] = Array.from(
      render().nativeElement.querySelectorAll('[data-testid="form-actions"] > *'),
    );

    // RTL packs them left and the first child lands rightmost, so this list is back to front.
    expect(actions.map((action) => action.textContent?.trim())).toEqual(['حفظ المكان', 'إلغاء']);
  });

  it('holds each gallery picker to what the package allows', () => {
    const pickers = render()
      .debugElement.queryAll(By.directive(MediaPicker))
      .map((picker) => picker.componentInstance as MediaPicker);

    expect(pickers.map((picker) => picker.limit())).toEqual([3, 1]);
    expect(pickers.map((picker) => picker.noun())).toEqual(['صور', 'فيديو']);
  });

  it('starts with a full week of opening hours', () => {
    const fixture = render();

    expect(
      fixture.nativeElement.querySelectorAll('app-working-hours-editor button[role="switch"]')
        .length,
    ).toBe(7);
  });

  it('"مفتوح 24 ساعة" opens every day of the week', () => {
    const fixture = render();

    const buttons: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('button'),
    );
    buttons.find((button) => button.textContent?.includes('مفتوح 24 ساعة'))?.click();
    fixture.detectChanges();

    const switches: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('app-working-hours-editor button[role="switch"]'),
    );
    expect(switches.every((toggle) => toggle.getAttribute('aria-checked') === 'true')).toBe(true);
  });

  it('confirms with a toast once the place is saved', async () => {
    const fixture = render();
    fillRequiredFields(fixture);
    submit(fixture);
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('تم حفظ المكان بنجاح');
    expect(text).toContain('تمت إضافة المكان بنجاح وسيظهر في قائمة الشركات والمتاجر.');
  });

  it('sends the fields, the week, the gallery and the products to be saved', async () => {
    savedRequests.length = 0;
    const fixture = render();
    fillRequiredFields(fixture);
    submit(fixture);
    await fixture.whenStable();

    expect(savedRequests).toHaveLength(1);
    const [{ id, request }] = savedRequests;
    expect(id).toBeNull();
    expect(request.value.name).toBe('صيدلية الحياة');
    expect(request.week).toHaveLength(7);
    expect(request.previousPlan).toBeNull();
  });

  it('sends nothing on an edit that changed nothing, yet confirms the save', async () => {
    savedRequests.length = 0;
    const fixture = render('place-1');
    submit(fixture);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(savedRequests).toHaveLength(0);
    expect(fixture.nativeElement.textContent).toContain('تم حفظ المكان بنجاح');
  });

  it('sends what the edit opened with, so the save can skip the parts nobody touched', async () => {
    savedRequests.length = 0;
    const fixture = render('place-1');
    fixture.componentInstance['form'].controls.name.setValue('اسم جديد');
    submit(fixture);
    await fixture.whenStable();

    expect(savedRequests).toHaveLength(1);
    const { saved } = savedRequests[0].request;
    expect(saved?.value.name).toBe('صيدلية الحياة');
    expect(saved?.products).toEqual(createPlaceDetail().products);
  });

  it('reads the place again after an edit is saved, but not the form choices', async () => {
    let placeReads = 0;
    let choiceReads = 0;
    const fixture = render('place-1', (placeId) => {
      placeReads += 1;
      return of(createPlaceDetail({ id: placeId }));
    });
    const repository = TestBed.inject(PlaceRepository);
    const readChoices = repository.getPlaceFormChoices.bind(repository);
    repository.getPlaceFormChoices = () => {
      choiceReads += 1;
      return readChoices();
    };
    fixture.componentInstance['form'].controls.name.setValue('اسم جديد');
    submit(fixture);
    await new Promise((resolve) => setTimeout(resolve));

    expect(placeReads).toBe(2);
    expect(choiceReads).toBe(0);
  });

  it('offers only the regions of the picked city', () => {
    const fixture = render();
    fixture.componentInstance['form'].controls.city.setValue('طرطوس');
    fixture.detectChanges();

    expect(fixture.componentInstance['regions']()).toContain('المركز');
  });

  it('offers the sub categories of the picked main category in a list', () => {
    const fixture = render('', undefined, CHOICES_WITH_SUB_CATEGORIES);
    fixture.componentInstance['form'].controls.mainCategory.setValue('صيدلية');
    fixture.detectChanges();

    const subCategory: HTMLSelectElement =
      fixture.nativeElement.querySelector('select#sub-category');
    expect(subCategory.disabled).toBe(false);
    expect(Array.from(subCategory.options).map((option) => option.value)).toEqual([
      '',
      'صيدلية ليلية',
    ]);
  });

  it('turns the sub category off and empties it when the main category has none', () => {
    const fixture = render('', undefined, CHOICES_WITH_SUB_CATEGORIES);
    const controls = fixture.componentInstance['form'].controls;
    controls.mainCategory.setValue('صيدلية');
    fixture.detectChanges();
    controls.subCategory.setValue('صيدلية ليلية');
    controls.mainCategory.setValue('مطعم');
    fixture.detectChanges();

    expect(
      (fixture.nativeElement.querySelector('select#sub-category') as HTMLSelectElement).disabled,
    ).toBe(true);
    expect(controls.subCategory.value).toBe('');
  });

  it('fades the sub category label with its field', () => {
    const label: HTMLElement = render()
      .nativeElement.querySelector('label[for="sub-category"]')
      .closest('app-field-label');

    expect(label.parentElement?.classList).toContain(
      '[&:has(:disabled)>app-field-label]:opacity-50',
    );
  });

  it('does not claim the place was saved while required fields are empty', () => {
    const fixture = render();
    submit(fixture);

    expect(fixture.nativeElement.textContent).not.toContain('تم حفظ المكان بنجاح');
  });

  it('marks the empty fields so the form says what is missing', () => {
    const fixture = render();
    submit(fixture);

    expect(fixture.componentInstance['form'].controls.name.touched).toBe(true);
  });

  it('offers the real plans by name, free first', () => {
    const options: HTMLOptionElement[] = Array.from(
      render().nativeElement.querySelectorAll('select#package option'),
    );

    expect(options.map((option) => option.textContent?.trim())).toEqual([
      'مجانية',
      'الباقة الذهبية',
    ]);
    expect(options.map((option) => option.value)).toEqual(['free', 'golden-plan']);
  });

  it('adds the products section and follows the limits of the plan picked', () => {
    const fixture = render();
    expect(fixture.nativeElement.textContent).toContain('المنتجات والخدمات');
    expect(fixture.nativeElement.textContent).toContain('0 / 3 منتجات وخدمات');

    const planField: HTMLSelectElement = fixture.nativeElement.querySelector('select#package');
    planField.value = 'golden-plan';
    planField.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('0 / 50 منتجات وخدمات');
    expect(fixture.nativeElement.textContent).toContain('0 / 100 صور');
    expect(fixture.nativeElement.textContent).toContain('الباقة الذهبية');
  });

  it('keeps a product added through the dialog', () => {
    const fixture = render();
    (fixture.nativeElement.querySelector('[data-testid="add-product"]') as HTMLElement).click();
    fixture.detectChanges();

    const setValue = (testId: string, value: string) => {
      const field: HTMLInputElement = fixture.nativeElement.querySelector(
        `[data-testid="${testId}"]`,
      );
      field.value = value;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };
    setValue('product-name', 'تنظيف بشرة عميق');
    setValue('product-price', '150');
    (fixture.nativeElement.querySelector('[data-testid="submit-product"]') as HTMLElement).click();
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('[data-testid="product-item"]').textContent,
    ).toContain('تنظيف بشرة عميق');
    expect(fixture.nativeElement.textContent).toContain('1 / 3 منتجات وخدمات');
  });

  it('fills every field with the saved place when editing', () => {
    const fixture = render('place-1');
    const detail = createPlaceDetail();

    expect(fieldValue(fixture, 'input#place-name')).toBe(detail.name);
    expect(fieldValue(fixture, 'input#owner-name')).toBe(detail.owner.name);
    expect(fieldValue(fixture, 'input#owner-phone')).toBe(detail.owner.phone);
    expect(fieldValue(fixture, 'input#owner-email')).toBe(detail.owner.email);
    expect(fieldValue(fixture, 'input#owner-password')).toBe('');
    expect(fieldValue(fixture, 'select#main-category')).toBe(detail.mainCategory);
    expect(fieldValue(fixture, 'select#sub-category')).toBe(detail.subCategory);
    expect(fieldValue(fixture, 'select#city')).toBe(detail.location.city);
    expect(fieldValue(fixture, 'select#region')).toBe(detail.location.region);
    expect(fieldValue(fixture, 'input#address')).toBe(detail.location.address);
    expect(fieldValue(fixture, 'input#phone')).toBe(detail.contact.phone);
    expect(fieldValue(fixture, 'input#extra-phone')).toBe(detail.contact.extraPhone);
    expect(fieldValue(fixture, 'input#website')).toBe(detail.contact.website);
    expect(fieldValue(fixture, '#social input[type="url"]')).toBe(
      'https://instagram.com/alhayatpharmacy',
    );
    expect(fieldValue(fixture, 'textarea#description')).toBe(detail.description);
    expect(fieldValue(fixture, 'select#package')).toBe(detail.subscription.plan.slug);
    expect(fieldValue(fixture, 'select#status')).toBe(detail.status);
  });

  it('opens the dialog filled in when editing a product, and replaces it on save', () => {
    const fixture = render('place-1');
    const firstProduct = fixture.componentInstance['products']()[0];

    click(fixture, '[data-testid="edit-product"]');

    expect(fieldValue(fixture, '[data-testid="product-name"]')).toBe(firstProduct.name);
    expect(fieldValue(fixture, '[data-testid="product-price"]')).toBe(String(firstProduct.price));
    expect(fixture.nativeElement.textContent).toContain('تعديل منتج أو خدمة');

    typeInto(fixture, 'product-name', 'اسم بعد التعديل');
    click(fixture, '[data-testid="submit-product"]');

    const names = fixture.componentInstance['products']().map((one) => one.name);
    expect(names[0]).toBe('اسم بعد التعديل');
    expect(names).toHaveLength(fixture.componentInstance['products']().length);
    expect(fixture.nativeElement.querySelector('app-product-dialog')).toBeNull();
  });

  it('asks before deleting a product, and keeps it when the admin backs out', () => {
    const fixture = render('place-1');
    const before = fixture.componentInstance['products']().length;

    click(fixture, '[data-testid="remove-product"]');
    expect(fixture.nativeElement.querySelector('app-confirm-dialog')).not.toBeNull();
    expect(fixture.componentInstance['products']()).toHaveLength(before);

    click(fixture, '[data-testid="cancel-confirm"]');
    expect(fixture.nativeElement.querySelector('app-confirm-dialog')).toBeNull();
    expect(fixture.componentInstance['products']()).toHaveLength(before);
  });

  it('deletes the product once the admin confirms', () => {
    const fixture = render('place-1');
    const removed = fixture.componentInstance['products']()[0];

    click(fixture, '[data-testid="remove-product"]');
    click(fixture, '[data-testid="confirm-action"]');

    const ids = fixture.componentInstance['products']().map((one) => one.id);
    expect(ids).not.toContain(removed.id);
    expect(fixture.nativeElement.querySelector('app-confirm-dialog')).toBeNull();
  });

  it('keeps the status picked in the dialog when a product is added', () => {
    const fixture = render();
    click(fixture, '[data-testid="add-product"]');

    typeInto(fixture, 'product-name', 'خدمة موقوفة');
    typeInto(fixture, 'product-price', '150');
    const status: HTMLSelectElement = fixture.nativeElement.querySelector(
      '[data-testid="product-status"]',
    );
    status.value = 'unavailable';
    status.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    click(fixture, '[data-testid="submit-product"]');

    const added = fixture.componentInstance['products']().at(-1);
    expect(added?.isAvailable).toBe(false);
  });

  it('shows the saved gallery, videos and products when editing', () => {
    const fixture = render('place-1');
    const detail = createPlaceDetail();

    const pickers = fixture.debugElement
      .queryAll(By.directive(MediaPicker))
      .map((picker) => picker.componentInstance as MediaPicker);
    expect(pickers[0].files().map((file) => file.previewUrl)).toEqual(detail.images);
    expect(pickers[1].files()).toHaveLength(detail.videos.length);
    expect(fixture.nativeElement.querySelectorAll('[data-testid="product-item"]')).toHaveLength(
      detail.products.length,
    );
  });

  it('shows every day closed when the saved place is closed all week', () => {
    const fixture = render('place-1', (placeId) =>
      of(createPlaceDetail({ id: placeId, workingHours: [], hasSavedHours: true })),
    );

    const switches: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('app-working-hours-editor button[role="switch"]'),
    );
    expect(switches.map((toggle) => toggle.getAttribute('aria-checked'))).toEqual(
      switches.map(() => 'false'),
    );
  });

  it('opens the days the saved place works on', () => {
    const fixture = render('place-1');

    const switches: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('app-working-hours-editor button[role="switch"]'),
    );
    // The fixture opens السبت and الأحد - الخميس, and leaves الجمعة closed.
    expect(switches.map((toggle) => toggle.getAttribute('aria-checked'))).toEqual([
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'false',
    ]);
  });

  it('leaves the form empty when adding', () => {
    expect(fieldValue(render(), 'input#place-name')).toBe('');
  });

  it('offers to load the place again when it fails', () => {
    let calls = 0;
    const fixture = render('place-1', (placeId) =>
      ++calls === 1
        ? throwError(() => new Error('تعذر تحميل المكان'))
        : of(createPlaceDetail({ id: placeId })),
    );

    expect(fixture.nativeElement.textContent).toContain('تعذر تحميل المكان');
    expect(fixture.nativeElement.querySelector('form')).toBeNull();

    (fixture.nativeElement.querySelector('app-error-state button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fieldValue(fixture, 'input#place-name')).toBe('صيدلية الحياة');
  });

  function platformRows(fixture: ReturnType<typeof render>): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('[data-role="platform-row"]'));
  }

  it('offers every ordering app, switched off, when adding', () => {
    const rows = platformRows(render());

    expect(
      rows.map((row) => row.querySelector('[data-role="platform-name"]')?.textContent?.trim()),
    ).toEqual(['طلبات (Talabat)', 'بي أوردر (BeeOrder)', 'يلا غو دليفري (YallaGo)']);
    expect(rows.every((row) => row.querySelector('input[type="url"]') === null)).toBe(true);
  });

  it('lists the saved ordering apps with their links when editing', () => {
    const rows = platformRows(render('place-1'));

    expect(rows).toHaveLength(2);
    expect(rows[0].querySelector<HTMLInputElement>('input[type="url"]')?.value).toBe(
      'https://beeorder.sy/store/alhayat-pharma',
    );
    expect(rows[1].querySelector('input[type="url"]')).toBeNull();
  });

  it('writes phones and links left to right, as the frame lays them out', () => {
    const element: HTMLElement = render().nativeElement;

    for (const id of [
      'owner-phone',
      'owner-email',
      'owner-password',
      'phone',
      'extra-phone',
      'website',
    ]) {
      expect(element.querySelector(`#${id}`)?.getAttribute('dir'), id).toBe('ltr');
    }
    expect(element.querySelector('#place-name')?.getAttribute('dir')).toBeNull();
  });

  it('keeps five fields in the basic card, the name in Arabic and English first, as the frame draws it', () => {
    const element: HTMLElement = render().nativeElement;
    const fields = Array.from(element.querySelectorAll('#basic-info input, #basic-info select'));

    expect(fields.map((field) => field.id)).toEqual([
      'place-name',
      'place-english-name',
      'owner-name',
      'main-category',
      'sub-category',
    ]);
    expect(element.querySelector('#owner-extra-phone')).toBeNull();
  });

  it('names the name, address and description fields by language, English written left to right', () => {
    const element: HTMLElement = render().nativeElement;
    const labelOf = (id: string) =>
      element.querySelector(`label[for="${id}"]`)?.textContent?.replace('*', '').trim();

    expect(labelOf('place-name')).toBe('اسم المكان بالعربي');
    expect(labelOf('place-english-name')).toBe('اسم المكان بالانكليزي');
    expect(labelOf('address')).toBe('العنوان بالتفصيل بالعربي');
    expect(labelOf('english-address')).toBe('العنوان بالتفصيل بالانكليزي');
    expect(labelOf('description')).toBe('وصف المكان بالعربي');
    expect(labelOf('english-description')).toBe('وصف المكان بالانكليزي');
    for (const id of ['place-english-name', 'english-address', 'english-description']) {
      expect(element.querySelector(`#${id}`)?.getAttribute('dir'), id).toBe('ltr');
    }
  });

  it('asks for the merchant sign-in: email and phone on the first row, password under the email', () => {
    const section: HTMLElement = render().nativeElement.querySelector('#merchant-account');
    const fields = Array.from(section.querySelectorAll('input'));
    const labels = Array.from(section.querySelectorAll('label'));

    expect(fields.map((field) => field.id)).toEqual([
      'owner-email',
      'owner-phone',
      'owner-password',
    ]);
    expect(labels.map((label) => label.children[0].textContent?.trim())).toEqual([
      'البريد الالكتروني',
      'رقم هاتف المالك /المسؤول',
      'كلمة المرور',
    ]);
    expect(section.querySelector('h2')?.textContent?.trim()).toBe('معلومات حساب التاجر');
    expect(fields.map((field) => field.type)).toEqual(['email', 'tel', 'password']);
    expect(section.querySelector('#owner-email')?.getAttribute('placeholder')).toBe(
      'example@gmail.com',
    );
    expect(section.querySelector('#owner-phone')?.getAttribute('placeholder')).toBeNull();
  });

  it('starts the email and the password at the right edge, as the frame draws the email', () => {
    const element: HTMLElement = render().nativeElement;

    for (const id of ['owner-email', 'owner-password']) {
      expect(element.querySelector('#' + id)?.classList, id).toContain('text-right');
    }
  });

  it('marks the three merchant fields required when adding a place', () => {
    const section: HTMLElement = render().nativeElement.querySelector('#merchant-account');

    expect(section.querySelectorAll('label .text-closed')).toHaveLength(3);
  });

  it('refuses a merchant email that is not an email', () => {
    const fixture = render();
    const form = fixture.componentInstance['form'];
    form.controls.ownerEmail.setValue('not-an-email');

    expect(form.controls.ownerEmail.valid).toBe(false);
    form.controls.ownerEmail.setValue('owner@example.com');
    expect(form.controls.ownerEmail.valid).toBe(true);
  });

  it('needs a password of at least 8 letters to add a place', () => {
    const form = render().componentInstance['form'];

    form.controls.ownerPassword.setValue('');
    expect(form.controls.ownerPassword.valid).toBe(false);
    form.controls.ownerPassword.setValue('short');
    expect(form.controls.ownerPassword.valid).toBe(false);
    form.controls.ownerPassword.setValue('long-enough');
    expect(form.controls.ownerPassword.valid).toBe(true);
  });

  it('lets an edit keep the saved password: the field may stay empty and has no star', () => {
    const fixture = render('place-1');
    const form = fixture.componentInstance['form'];
    const section: HTMLElement = fixture.nativeElement.querySelector('#merchant-account');
    const passwordLabel = section.querySelector('label[for="owner-password"]');

    expect(form.controls.ownerPassword.value).toBe('');
    expect(form.controls.ownerPassword.valid).toBe(true);
    expect(passwordLabel?.querySelector('.text-closed')).toBeNull();
    form.controls.ownerPassword.setValue('short');
    expect(form.controls.ownerPassword.valid).toBe(false);
  });

  it('hides the password until the eye is clicked, and hides it again on a second click', () => {
    const fixture = render();
    const password: HTMLInputElement = fixture.nativeElement.querySelector('#owner-password');
    const eye: HTMLButtonElement = fixture.nativeElement.querySelector(
      '#merchant-account button[appPasswordVisibilityToggle]',
    );

    expect(password.type).toBe('password');
    expect((eye.querySelector('app-icon span') as HTMLElement).style.width).toBe('20px');
    eye.click();
    fixture.detectChanges();
    expect(password.type).toBe('text');
    eye.click();
    fixture.detectChanges();
    expect(password.type).toBe('password');
  });

  it('puts a strong random password in the field and shows it, so the admin can pass it on', () => {
    const fixture = render();
    const form = fixture.componentInstance['form'];
    const generate: HTMLButtonElement = fixture.nativeElement.querySelector(
      '[data-testid="generate-password"]',
    );

    expect(generate.type).toBe('button');
    expect(generate.textContent?.trim()).toBe('إنشاء كلمة مرور');
    generate.click();
    fixture.detectChanges();

    const first = form.controls.ownerPassword.value;
    expect(first).toHaveLength(12);
    expect(form.controls.ownerPassword.valid).toBe(true);
    expect(form.controls.ownerPassword.dirty).toBe(true);
    expect(fieldValue(fixture, '#owner-password')).toBe(first);
    expect((fixture.nativeElement.querySelector('#owner-password') as HTMLInputElement).type).toBe(
      'text',
    );
    generate.click();
    expect(form.controls.ownerPassword.value).not.toBe(first);
  });

  it('tells the admin on the edit page that an empty password keeps the saved one', () => {
    const editPassword = render('place-1').nativeElement.querySelector('#owner-password');
    const addPassword = render().nativeElement.querySelector('#owner-password');

    expect(editPassword.getAttribute('placeholder')).toBe(
      'اتركها فارغة للإبقاء على كلمة المرور الحالية',
    );
    expect(addPassword.getAttribute('placeholder')).toBeNull();
  });

  it('lets the admin change the merchant password on the edit page', () => {
    const element: HTMLElement = render('place-1').nativeElement;

    expect((element.querySelector('#owner-password') as HTMLInputElement).disabled).toBe(false);
  });

  it('locks the merchant email and phone on the edit page', () => {
    const fixture = render('place-1');
    const controls = fixture.componentInstance['form'].controls;

    for (const id of ['owner-email', 'owner-phone']) {
      expect((fixture.nativeElement.querySelector('#' + id) as HTMLInputElement).disabled, id).toBe(
        true,
      );
    }
    expect(controls.ownerEmail.disabled).toBe(true);
    expect(controls.ownerPhone.disabled).toBe(true);
  });

  it('keeps the merchant email and phone open when adding a place', () => {
    const element: HTMLElement = render().nativeElement;

    for (const id of ['owner-email', 'owner-phone']) {
      expect((element.querySelector('#' + id) as HTMLInputElement).disabled, id).toBe(false);
    }
  });

  it('puts the Arabic and English addresses side by side, one column each', () => {
    const element: HTMLElement = render().nativeElement;

    expect(element.querySelector('#address')?.closest('.col-span-2')).toBeNull();
    expect(element.querySelector('#english-address')?.closest('.col-span-2')).toBeNull();
  });

  it('draws the frame chevron on every dropdown', () => {
    const selects: HTMLElement[] = Array.from(render().nativeElement.querySelectorAll('select'));

    expect(selects.map((select) => select.id)).toEqual([
      'main-category',
      'sub-category',
      'city',
      'region',
      'package',
      'status',
    ]);
    expect(
      selects.every((select) => select.parentElement?.tagName === 'APP-PLACE-SELECT-FRAME'),
    ).toBe(true);
  });

  it('outlines "إلغاء" in red, as the frame draws the footer', () => {
    const element: HTMLElement = render().nativeElement;
    const actions = Array.from(
      element.querySelectorAll<HTMLElement>('[data-testid="form-actions"] > *'),
    );
    const cancel = actions.find((action) => action.textContent?.trim() === 'إلغاء');

    expect(cancel?.classList).toContain('border-closed');
  });

  it('keeps the save bar above the map', () => {
    const fixture = render();
    const mapBox: HTMLElement = fixture.nativeElement.querySelector('[data-testid="map-box"]');
    const saveBar: HTMLElement = fixture.nativeElement.querySelector(
      '[data-testid="form-actions"]',
    );

    // Leaflet paints its panes at z-index 400 and its controls at 1000, so the map
    // has to be its own stacking context or it covers the bar.
    expect(mapBox.className).toContain('isolate');
    expect(saveBar.className).toContain('z-30');
  });
});

describe('PlaceForm sections', () => {
  function renderWithFragment(fragment: string) {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: PlaceRepository,
          useValue: {
            getPlace: (id: string) => of(createPlaceDetail({ id })),
            getPlaceFormChoices: () => of(PLACE_FORM_CHOICES_FIXTURE),
          },
        },
        { provide: ActivatedRoute, useValue: { fragment: of(fragment) } },
        { provide: SocialPlatformRepository, useClass: FakeSocialPlatformRepository },
      ],
    });
    const fixture = TestBed.createComponent(PlaceForm);
    fixture.componentRef.setInput('id', 'place-1');
    fixture.detectChanges();
    return fixture;
  }

  it('gives every section the anchor the detail page links to', () => {
    const sections: HTMLElement[] = Array.from(
      render().nativeElement.querySelectorAll('form > [id]'),
    );

    expect(sections.map((section) => section.id)).toEqual([
      'basic-info',
      'merchant-account',
      'location',
      'details',
      'social',
      'delivery',
      'working-hours',
      'subscription',
      'media',
      'products',
    ]);
  });

  it('scrolls to the section the route fragment names', () => {
    const scrolled: string[] = [];
    Element.prototype.scrollIntoView = function scrollIntoView(this: Element) {
      scrolled.push(this.id);
    };

    renderWithFragment('working-hours');

    expect(scrolled).toEqual(['working-hours']);
  });
});

describe('PlaceForm while saving', () => {
  it('spins on the save button until every part of the place is saved', () => {
    const fixture = render('', undefined, PLACE_FORM_CHOICES_FIXTURE, () => NEVER);
    fillRequiredFields(fixture);

    submit(fixture);

    const save = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    expect(save.querySelector('app-spinner')).not.toBeNull();
  });
});
