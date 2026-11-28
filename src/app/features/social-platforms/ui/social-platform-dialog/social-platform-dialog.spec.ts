import { TestBed } from '@angular/core/testing';
import { SocialPlatformDraft } from '../../models/social-platform-draft';
import { SocialPlatformDialog } from './social-platform-dialog';

const ICON = new File(['<svg/>'], 'tiktok.svg', { type: 'image/svg+xml' });

function render() {
  URL.createObjectURL = () => 'blob:icon';
  const fixture = TestBed.createComponent(SocialPlatformDialog);
  fixture.detectChanges();
  const element = fixture.nativeElement as HTMLElement;
  const submitted: SocialPlatformDraft[] = [];
  fixture.componentInstance.submitted.subscribe((draft) => submitted.push(draft));
  return { fixture, element, submitted };
}

function type(element: HTMLElement, id: string, value: string): void {
  const input = element.querySelector<HTMLInputElement>(`#${id}`)!;
  input.value = value;
  input.dispatchEvent(new Event('input'));
}

function pickIcon(element: HTMLElement): void {
  const input = element.querySelector<HTMLInputElement>('input[type="file"]')!;
  Object.defineProperty(input, 'files', { value: [ICON], configurable: true });
  input.dispatchEvent(new Event('change'));
}

function submitButton(element: HTMLElement): HTMLButtonElement {
  return element.querySelector<HTMLButtonElement>('[data-testid="submit-social-platform"]')!;
}

describe('SocialPlatformDialog', () => {
  it('shows the heading, fields and buttons of the frame', () => {
    const { element } = render();
    const labels = [...element.querySelectorAll('app-field-label')].map((label) =>
      label.textContent?.replace('*', '').trim(),
    );

    expect(element.querySelector('h2')?.textContent).toContain('إضافة وسيلة تواصل جديدة');
    expect(element.textContent).toContain(
      'أدخل بيانات المنصة الجديدة لتظهر للمستخدمين في تطبيق MapMob',
    );
    expect(labels).toEqual([
      'أيقونة المنصة',
      'اسم وسيلة التواصل بالعربية',
      'اسم وسيلة التواصل بالانكليزي',
      'رابط الحساب الرسمي',
    ]);
    expect(element.textContent).toContain('PNG, JPG, SVG, WEBP (128x128)');
    expect(element.querySelector('#social-platform-url')?.getAttribute('dir')).toBe('ltr');
    expect(submitButton(element).textContent).toContain('إضافة وسيلة تواصل');
  });

  it('asks for the icon, the Arabic name and the account link before adding', () => {
    const { fixture, element, submitted } = render();

    submitButton(element).click();
    fixture.detectChanges();

    const alerts = [...element.querySelectorAll('[role="alert"]')].map((alert) =>
      alert.textContent?.trim(),
    );
    expect(alerts).toEqual([
      'أضف أيقونة المنصة',
      'أدخل اسم وسيلة التواصل بالعربية',
      'أدخل رابط الحساب الرسمي',
    ]);
    expect(submitted).toEqual([]);
  });

  it('refuses an account link that is not a full web address', () => {
    const { fixture, element } = render();

    type(element, 'social-platform-url', 'tiktok.com');
    submitButton(element).click();
    fixture.detectChanges();

    expect(element.textContent).toContain('أدخل رابطاً كاملاً يبدأ بـ');
  });

  it('sends the icon, both names and the account link', () => {
    const { fixture, element, submitted } = render();

    pickIcon(element);
    type(element, 'social-platform-name', 'تيك توك');
    type(element, 'social-platform-english-name', 'TikTok');
    type(element, 'social-platform-url', 'https://tiktok.com/@mapmobapp');
    submitButton(element).click();
    fixture.detectChanges();

    expect(submitted).toEqual([
      {
        name: 'تيك توك',
        englishName: 'TikTok',
        iconFile: ICON,
        accountUrl: 'https://tiktok.com/@mapmobapp',
      },
    ]);
  });

  it('closes on cancel', () => {
    const { fixture, element } = render();
    const cancelled: void[] = [];
    fixture.componentInstance.cancelled.subscribe(() => cancelled.push(undefined));

    element.querySelector<HTMLButtonElement>('[data-testid="cancel-social-platform"]')!.click();

    expect(cancelled).toHaveLength(1);
  });

  it('locks the buttons while the platform is being saved', () => {
    const { fixture, element } = render();

    fixture.componentRef.setInput('isBusy', true);
    fixture.detectChanges();

    expect(submitButton(element).disabled).toBe(true);
  });
});
