import { TestBed } from '@angular/core/testing';
import { SignInMethod } from '../../models/sign-in-method';
import { SignInMethodTabs } from './sign-in-method-tabs';

function render(method: SignInMethod) {
  const fixture = TestBed.createComponent(SignInMethodTabs);
  fixture.componentRef.setInput('method', method);
  fixture.detectChanges();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

describe('SignInMethodTabs', () => {
  it('lists email first (the right tab in RTL), then phone, marking the picked one', () => {
    const { element } = render('phone');

    const tabs = [...element.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    expect(tabs.map((tab) => tab.textContent!.trim())).toEqual(['البريد الالكتروني', 'رقم الهاتف']);
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['false', 'true']);
  });

  it('tells which tab was picked', () => {
    const { fixture, element } = render('email');
    const picked: SignInMethod[] = [];
    fixture.componentInstance.methodChange.subscribe((method) => picked.push(method));

    element.querySelectorAll<HTMLButtonElement>('[role="tab"]')[1].click();

    expect(picked).toEqual(['phone']);
  });
});
