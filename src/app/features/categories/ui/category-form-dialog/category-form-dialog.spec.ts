import { TestBed } from '@angular/core/testing';
import { CategoryDraft } from '../../models/category-draft';
import { buildCategoryFormCopy } from '../category-dialog-copy';
import { CategoryFormDialog } from './category-form-dialog';
import { tryEveryWayOut } from '../../../../shared/testing/try-every-way-out';

const PARENTS = [
  { value: 'm1', label: 'مطاعم' },
  { value: 'm2', label: 'مقاهي' },
];
const NEW_DRAFT: CategoryDraft = {
  name: '',
  englishName: '',
  kind: 'main',
  parentId: null,
  icon: 'utensils-crossed',
  color: '#0583EC',
};

function render(mode: 'create' | 'edit', draft: CategoryDraft = NEW_DRAFT) {
  const fixture = TestBed.createComponent(CategoryFormDialog);
  fixture.componentRef.setInput('mode', mode);
  fixture.componentRef.setInput('copy', buildCategoryFormCopy(mode));
  fixture.componentRef.setInput('initialDraft', draft);
  fixture.componentRef.setInput('parentOptions', PARENTS);
  fixture.detectChanges();
  return fixture;
}

function query<T extends Element>(fixture: ReturnType<typeof render>, testId: string): T | null {
  return (fixture.nativeElement as HTMLElement).querySelector<T>(`[data-testid="${testId}"]`);
}

function typeInto(fixture: ReturnType<typeof render>, testId: string, text: string): void {
  const input = query<HTMLInputElement>(fixture, testId)!;
  input.value = text;
  input.dispatchEvent(new Event('input'));
  fixture.detectChanges();
}

/** Both names are required, so most tests type the two. */
function typeName(fixture: ReturnType<typeof render>, name: string, englishName = 'Hotels'): void {
  typeInto(fixture, 'category-name', name);
  typeInto(fixture, 'category-english-name', englishName);
}

function captureSubmits(fixture: ReturnType<typeof render>): CategoryDraft[] {
  const submitted: CategoryDraft[] = [];
  fixture.componentInstance.submitted.subscribe((draft) => submitted.push(draft));
  return submitted;
}

describe('CategoryFormDialog', () => {
  it('opens the add dialog with its title, subtitle, kind picker and icon picker', () => {
    const fixture = render('create');
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('إضافة تصنيف جديد');
    expect(element.textContent).toContain('أضف تصنيفاً رئيسياً أو فرعياً ليظهر ضمن تطبيق MapMob.');
    expect(query<HTMLInputElement>(fixture, 'category-name')?.placeholder).toBe('اسم التصنيف');
    expect(element.querySelector('app-category-kind-picker')).toBeTruthy();
    expect(element.querySelector('app-category-icon-picker')).toBeTruthy();
    expect(element.textContent).toContain('لون أيقونة التصنيف');
    expect(query(fixture, 'category-parent')).toBeNull();
    expect(query(fixture, 'category-submit')?.textContent?.trim()).toBe('إضافة التصنيف');
  });

  it('asks for the parent once the sub kind is picked, starting on the first main category', () => {
    const fixture = render('create');

    (fixture.nativeElement.querySelectorAll('input[type="radio"]')[1] as HTMLInputElement).click();
    fixture.detectChanges();

    const parent = query<HTMLSelectElement>(fixture, 'category-parent')!;
    expect(fixture.nativeElement.textContent).toContain('اختر التصنيف الرئيسي التابع له');
    expect(parent.value).toBe('m1');
  });

  it('asks for the name in Arabic and in English, both required, English written left to right', () => {
    const element = render('create').nativeElement as HTMLElement;
    const labelOf = (id: string) =>
      element.querySelector(`label[for="${id}"]`)?.textContent?.replace(/\s+/g, ' ').trim();

    expect(labelOf('category-name')).toBe('اسم التصنيف عربي*');
    expect(labelOf('category-english-name')).toBe('اسم التصنيف انكليزي*');
    expect(element.querySelector('#category-english-name')?.getAttribute('dir')).toBe('ltr');
  });

  it('keeps submit locked until both names are typed', () => {
    const fixture = render('create');
    const submit = query<HTMLButtonElement>(fixture, 'category-submit')!;
    expect(submit.disabled).toBe(true);

    typeName(fixture, '   ');
    expect(submit.disabled).toBe(true);

    typeName(fixture, 'فنادق', ' ');
    expect(submit.disabled).toBe(true);

    typeName(fixture, 'فنادق');
    expect(submit.disabled).toBe(false);
  });

  it('submits a trimmed main category with the picked icon and no parent', () => {
    const fixture = render('create');
    const submitted = captureSubmits(fixture);

    typeName(fixture, '  فنادق ', ' Hotels ');
    (
      fixture.nativeElement.querySelectorAll(
        'app-category-icon-picker button',
      )[6] as HTMLButtonElement
    ).click();
    fixture.detectChanges();
    query<HTMLButtonElement>(fixture, 'category-submit')!.click();

    expect(submitted).toEqual([
      {
        name: 'فنادق',
        englishName: 'Hotels',
        kind: 'main',
        parentId: null,
        icon: 'store',
        color: '#0583EC',
      },
    ]);
  });

  it('opens the edit dialog of a sub category without the kind picker', () => {
    const fixture = render('edit', {
      name: 'مطاعم بحرية',
      englishName: 'Seafood',
      kind: 'sub',
      parentId: 'm2',
      icon: 'coffee',
      color: '#0583EC',
    });
    const submitted = captureSubmits(fixture);
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('تعديل التصنيف');
    expect(element.querySelector('app-category-kind-picker')).toBeNull();
    expect(query<HTMLInputElement>(fixture, 'category-name')?.value).toBe('مطاعم بحرية');
    expect(query<HTMLInputElement>(fixture, 'category-english-name')?.value).toBe('Seafood');
    expect(element.textContent).toContain('التصنيف الرئيسي التابع له');

    const parent = query<HTMLSelectElement>(fixture, 'category-parent')!;
    expect(parent.value).toBe('m2');
    parent.value = 'm1';
    parent.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    query<HTMLButtonElement>(fixture, 'category-submit')!.click();

    expect(submitted).toEqual([
      {
        name: 'مطاعم بحرية',
        englishName: 'Seafood',
        kind: 'sub',
        parentId: 'm1',
        icon: 'coffee',
        color: '#0583EC',
      },
    ]);
  });

  it('hides the parent field when editing a main category', () => {
    const fixture = render('edit', {
      name: 'مطاعم',
      englishName: 'Restaurants',
      kind: 'main',
      parentId: null,
      icon: 'utensils-crossed',
      color: '#0583EC',
    });

    expect(query(fixture, 'category-parent')).toBeNull();
    expect(query(fixture, 'category-submit')?.textContent?.trim()).toBe('حفظ التغييرات');
  });

  it('locks submit for a sub category when no main category exists', () => {
    const fixture = render('create', { ...NEW_DRAFT, kind: 'sub' });
    fixture.componentRef.setInput('parentOptions', []);
    typeName(fixture, 'مخابز');

    expect(query<HTMLButtonElement>(fixture, 'category-submit')?.disabled).toBe(true);
  });

  it('locks submit while saving', () => {
    const fixture = render('create');
    typeName(fixture, 'فنادق');
    fixture.componentRef.setInput('isBusy', true);
    fixture.detectChanges();

    expect(query<HTMLButtonElement>(fixture, 'category-submit')?.disabled).toBe(true);
  });

  it('cancels from the close button, the cancel button, the backdrop and Escape', () => {
    const fixture = render('create');
    const cancelled = vi.fn();
    fixture.componentInstance.cancelled.subscribe(cancelled);

    query<HTMLButtonElement>(fixture, 'category-close')!.click();
    query<HTMLButtonElement>(fixture, 'category-cancel')!.click();
    (fixture.nativeElement.querySelector('[role="dialog"]') as HTMLElement).click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(cancelled).toHaveBeenCalledTimes(4);
  });
});

describe('CategoryFormDialog while saving', () => {
  it('spins on the save button and cannot be closed until the save ends', () => {
    const fixture = render('create');
    const closes = vi.fn();
    fixture.componentInstance.cancelled.subscribe(closes);
    fixture.componentRef.setInput('isBusy', true);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('button[type="submit"] app-spinner')).not.toBeNull();

    tryEveryWayOut(element);

    expect(closes).not.toHaveBeenCalled();
  });
});
