import { TestBed } from '@angular/core/testing';
import { buildSocialPlatform } from '../../../../social-platforms/testing/social-platform-fixture';
import { createSocialAccountGroup } from '../../../state/social-account-form';
import { PlaceSocialAccountCard } from './place-social-account-card';

function render(platform = buildSocialPlatform()) {
  const account = createSocialAccountGroup({
    platformKey: 'instagram',
    links: [{ type: 'story', url: 'https://instagram.com/stories/a' }],
  });
  const fixture = TestBed.createComponent(PlaceSocialAccountCard);
  fixture.componentRef.setInput('account', account);
  fixture.componentRef.setInput('platform', platform);
  fixture.detectChanges();
  const element = fixture.nativeElement as HTMLElement;
  return { fixture, element, account };
}

function linkRows(element: HTMLElement): HTMLElement[] {
  return [...element.querySelectorAll<HTMLElement>('[data-role="social-link"]')];
}

describe('PlaceSocialAccountCard', () => {
  it('names the platform in Arabic and English beside its icon', () => {
    const { element } = render();

    expect(element.querySelector('[data-role="platform-name"]')?.textContent?.trim()).toBe(
      'إنستغرام (Instagram)',
    );
    expect(element.querySelector('img')?.getAttribute('src')).toBe(
      'assets/social-icons/instagram.svg',
    );
  });

  it('shows the key of a platform that is no longer in the list', () => {
    const { element } = render(null as never);

    expect(element.querySelector('[data-role="platform-name"]')?.textContent?.trim()).toBe(
      'instagram',
    );
  });

  it('shows each link with its type and its address, written left to right', () => {
    const { element } = render();
    const [row] = linkRows(element);
    const select = row.querySelector('select')!;
    const options = [...select.options].map((option) => option.textContent?.trim());

    expect(options).toEqual(['صفحة (page)', 'منشور (post)', 'قصة (story)']);
    expect(select.value).toBe('story');
    expect(row.querySelector<HTMLInputElement>('input[type="url"]')?.value).toBe(
      'https://instagram.com/stories/a',
    );
    expect(row.querySelector('input[type="url"]')?.getAttribute('dir')).toBe('ltr');
  });

  it('adds an empty page link, and removes a link', () => {
    const { fixture, element, account } = render();

    element.querySelector<HTMLButtonElement>('[data-testid="add-social-link"]')!.click();
    fixture.detectChanges();
    expect(linkRows(element)).toHaveLength(2);
    expect(account.controls.links.at(1).getRawValue()).toEqual({ type: 'page', url: '' });

    linkRows(element)[0]
      .querySelector<HTMLButtonElement>('[data-testid="remove-social-link"]')!
      .click();
    fixture.detectChanges();
    expect(account.controls.links.getRawValue()).toEqual([{ type: 'page', url: '' }]);
  });

  it('puts the cursor in the address when its edit button is pressed', () => {
    const { element } = render();
    document.body.appendChild(element);

    linkRows(element)[0]
      .querySelector<HTMLButtonElement>('[data-testid="edit-social-link"]')!
      .click();

    expect(document.activeElement).toBe(linkRows(element)[0].querySelector('input[type="url"]'));
    element.remove();
  });

  it('folds the links away and opens them again', () => {
    const { fixture, element } = render();
    const toggle = element.querySelector<HTMLButtonElement>(
      '[data-testid="toggle-social-account"]',
    )!;

    toggle.click();
    fixture.detectChanges();
    expect(linkRows(element)).toHaveLength(0);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    fixture.detectChanges();
    expect(linkRows(element)).toHaveLength(1);
  });

  it('asks its section to remove the whole account', () => {
    const { fixture, element } = render();
    const removed: void[] = [];
    fixture.componentInstance.removed.subscribe(() => removed.push(undefined));

    element.querySelector<HTMLButtonElement>('[data-testid="remove-social-account"]')!.click();

    expect(removed).toHaveLength(1);
  });
});
