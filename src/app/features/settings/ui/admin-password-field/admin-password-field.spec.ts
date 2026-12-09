import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { RANDOM_PASSWORD_LENGTH } from '../../../../shared/security/random-password';
import { AdminPasswordField } from './admin-password-field';

function render(error: string | null = null) {
  const control = new FormControl('', { nonNullable: true });
  const fixture = TestBed.createComponent(AdminPasswordField);
  fixture.componentRef.setInput('control', control);
  fixture.componentRef.setInput('error', error);
  fixture.detectChanges();
  const element = fixture.nativeElement as HTMLElement;
  const input = () => element.querySelector('#admin-password') as HTMLInputElement;
  return { fixture, element, control, input };
}

describe('AdminPasswordField', () => {
  it('labels a hidden new-password input bound to the control', () => {
    const { element, control, input } = render();

    expect(element.querySelector('label')?.getAttribute('for')).toBe('admin-password');
    expect(element.textContent).toContain('كلمة المرور');
    expect(input().type).toBe('password');
    expect(input().getAttribute('autocomplete')).toBe('new-password');

    control.setValue('Admin#2026x');
    expect(input().value).toBe('Admin#2026x');
  });

  it('shows the password when the eye is pressed', () => {
    const { fixture, element, input } = render();

    (element.querySelector('button[aria-pressed]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(input().type).toBe('text');
  });

  it('makes a password and shows it, so the admin can pass it on', () => {
    const { fixture, element, control, input } = render();

    (element.querySelector('[data-testid="generate-password"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(control.value).toHaveLength(RANDOM_PASSWORD_LENGTH);
    expect(control.touched).toBe(true);
    expect(input().type).toBe('text');
  });

  it('shows the error under the field', () => {
    const { element, input } = render('اكتب كلمة مرور من 8 أحرف على الأقل');

    expect(element.textContent).toContain('اكتب كلمة مرور من 8 أحرف على الأقل');
    expect(input().getAttribute('aria-invalid')).toBe('true');
  });
});
