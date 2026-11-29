import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { AuthPhoneField } from './auth-phone-field';

describe('AuthPhoneField', () => {
  it('shows the Syrian flag and +963 before the number box', () => {
    const fixture = TestBed.createComponent(AuthPhoneField);
    const control = new FormControl('', { nonNullable: true });
    fixture.componentRef.setInput('control', control);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('label')!.textContent!.trim()).toBe('رقم الهاتف');
    expect(element.querySelector('img')!.getAttribute('src')).toBe('assets/flags/syria.svg');
    expect(element.textContent).toContain('+963');
    const input = element.querySelector<HTMLInputElement>('input#phone')!;
    expect([input.type, input.placeholder, input.inputMode]).toEqual([
      'tel',
      '93xxxxxxx',
      'numeric',
    ]);

    input.value = '931234567';
    input.dispatchEvent(new Event('input'));
    expect(control.value).toBe('931234567');
  });
});
