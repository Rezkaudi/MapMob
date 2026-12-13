import { TestBed } from '@angular/core/testing';
import { FormArray } from '@angular/forms';
import { FakeSocialPlatformRepository } from '../../../../social-platforms/testing/fake-social-platform.repository';
import { SocialPlatformRepository } from '../../../../social-platforms/data/social-platform.repository';
import {
  SocialAccountFormGroup,
  createSocialAccountGroup,
} from '../../../state/social-account-form';
import { PlaceSocialSection } from './place-social-section';

const ICON = new File(['<svg/>'], 'tiktok.svg', { type: 'image/svg+xml' });

function render() {
  URL.createObjectURL = () => 'blob:icon';
  TestBed.configureTestingModule({
    providers: [{ provide: SocialPlatformRepository, useClass: FakeSocialPlatformRepository }],
  });
  const accounts = new FormArray<SocialAccountFormGroup>([
    createSocialAccountGroup({
      platformKey: 'instagram',
      links: [{ type: 'page', url: 'https://instagram.com/a' }],
    }),
  ]);
  const fixture = TestBed.createComponent(PlaceSocialSection);
  fixture.componentRef.setInput('accounts', accounts);
  fixture.detectChanges();
  const element = fixture.nativeElement as HTMLElement;
  return { fixture, element, accounts };
}

function click(element: HTMLElement, testId: string): void {
  element.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`)!.click();
}

function choices(element: HTMLElement): string[] {
  return [...element.querySelectorAll('[data-testid="social-platform-choice"]')].map(
    (choice) => choice.textContent?.trim() ?? '',
  );
}

describe('PlaceSocialSection', () => {
  it('heads the card "وسائل التواصل" and shows one card per account', () => {
    const { element } = render();

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('وسائل التواصل');
    expect(element.querySelectorAll('app-place-social-account-card')).toHaveLength(1);
  });

  it('offers the platforms the place has no card for yet, then a new one', () => {
    const { fixture, element } = render();

    click(element, 'add-social-account');
    fixture.detectChanges();

    expect(choices(element)).toEqual([
      'فيسبوك (Facebook)',
      'واتساب (WhatsApp)',
      'تلغرام (Telegram)',
      'إضافة منصة جديدة',
    ]);
  });

  it('adds a card with one empty link for the picked platform', () => {
    const { fixture, element, accounts } = render();

    click(element, 'add-social-account');
    fixture.detectChanges();
    element
      .querySelectorAll<HTMLButtonElement>('[data-testid="social-platform-choice"]')[1]
      .click();
    fixture.detectChanges();

    expect(accounts.getRawValue().at(-1)).toEqual({
      platformKey: 'whatsapp',
      links: [{ type: 'page', url: '' }],
    });
    expect(element.querySelector('[data-testid="social-platform-choice"]')).toBeNull();
  });

  it('adds a new platform from the dialog, with its account link as the first link', async () => {
    const { fixture, element, accounts } = render();

    click(element, 'add-social-account');
    fixture.detectChanges();
    element
      .querySelectorAll<HTMLButtonElement>('[data-testid="social-platform-choice"]')[3]
      .click();
    fixture.detectChanges();
    const dialog = element.querySelector('app-social-platform-dialog')!;
    const file = dialog.querySelector<HTMLInputElement>('input[type="file"]')!;
    Object.defineProperty(file, 'files', { value: [ICON], configurable: true });
    file.dispatchEvent(new Event('change'));
    for (const [id, value] of [
      ['social-platform-name', 'تيك توك'],
      ['social-platform-english-name', 'TikTok'],
      ['social-platform-url', 'https://tiktok.com/@alhayat'],
    ]) {
      const input = dialog.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    dialog.querySelector<HTMLButtonElement>('[data-testid="submit-social-platform"]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(accounts.getRawValue().at(-1)).toEqual({
      platformKey: 'tiktok',
      links: [{ type: 'page', url: 'https://tiktok.com/@alhayat' }],
    });
    expect(element.querySelector('app-social-platform-dialog')).toBeNull();
    expect(element.textContent).toContain('تيك توك (TikTok)');
  });

  it('removes a card when it asks to', () => {
    const { fixture, element, accounts } = render();

    click(element, 'remove-social-account');
    fixture.detectChanges();

    expect(accounts.length).toBe(0);
    expect(element.querySelectorAll('app-place-social-account-card')).toHaveLength(0);
  });
});
