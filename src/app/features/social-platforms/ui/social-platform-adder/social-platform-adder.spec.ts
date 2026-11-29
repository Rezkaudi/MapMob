import { TestBed } from '@angular/core/testing';
import { FakeSocialPlatformRepository } from '../../testing/fake-social-platform.repository';
import { SocialPlatformRepository } from '../../data/social-platform.repository';
import { SocialPlatformAddition } from '../../models/social-platform-addition';
import { SocialPlatformAdder } from './social-platform-adder';

const ICON = new File(['<svg/>'], 'tiktok.svg', { type: 'image/svg+xml' });

function render(usedKeys: readonly string[] = ['instagram']) {
  URL.createObjectURL = () => 'blob:icon';
  TestBed.configureTestingModule({
    providers: [{ provide: SocialPlatformRepository, useClass: FakeSocialPlatformRepository }],
  });
  const fixture = TestBed.createComponent(SocialPlatformAdder);
  fixture.componentRef.setInput('usedKeys', usedKeys);
  fixture.detectChanges();
  const added: SocialPlatformAddition[] = [];
  fixture.componentInstance.added.subscribe((addition) => added.push(addition));
  return { fixture, element: fixture.nativeElement as HTMLElement, added };
}

function openPicker(fixture: ReturnType<typeof render>['fixture']): HTMLElement {
  const element = fixture.nativeElement as HTMLElement;
  element.querySelector<HTMLButtonElement>('[data-testid="add-social-account"]')!.click();
  fixture.detectChanges();
  return element;
}

function choices(element: HTMLElement): HTMLButtonElement[] {
  return [...element.querySelectorAll<HTMLButtonElement>('[data-testid="social-platform-choice"]')];
}

describe('SocialPlatformAdder', () => {
  it('shows the dashed "إضافة وسيلة تواصل جديدة" button', () => {
    const { element } = render();

    expect(element.querySelector('[data-testid="add-social-account"]')?.textContent?.trim()).toBe(
      'إضافة وسيلة تواصل جديدة',
    );
  });

  it('offers the platforms not used yet, then a new one', () => {
    const { fixture } = render(['instagram', 'telegram']);

    const element = openPicker(fixture);

    expect(choices(element).map((choice) => choice.textContent?.trim())).toEqual([
      'فيسبوك (Facebook)',
      'واتساب (WhatsApp)',
      'إضافة منصة جديدة',
    ]);
  });

  it('hands back the picked platform with an empty first link, and closes the list', () => {
    const { fixture, added } = render();

    const element = openPicker(fixture);
    choices(element)[0].click();
    fixture.detectChanges();

    expect(added).toEqual([{ platformKey: 'facebook', firstUrl: '' }]);
    expect(choices(element)).toHaveLength(0);
  });

  it('adds a new platform from the dialog, with its account link as the first link', async () => {
    const { fixture, added } = render();

    const element = openPicker(fixture);
    choices(element).at(-1)!.click();
    fixture.detectChanges();
    const dialog = element.querySelector('app-social-platform-dialog')!;
    const file = dialog.querySelector<HTMLInputElement>('input[type="file"]')!;
    Object.defineProperty(file, 'files', { value: [ICON], configurable: true });
    file.dispatchEvent(new Event('change'));
    for (const [id, value] of [
      ['social-platform-name', 'تيك توك'],
      ['social-platform-english-name', 'TikTok'],
      ['social-platform-url', 'https://tiktok.com/@mapmobapp'],
    ]) {
      const input = dialog.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    dialog.querySelector<HTMLButtonElement>('[data-testid="submit-social-platform"]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(added).toEqual([{ platformKey: 'tiktok', firstUrl: 'https://tiktok.com/@mapmobapp' }]);
    expect(element.querySelector('app-social-platform-dialog')).toBeNull();
  });
});
