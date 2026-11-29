import {
  createPhoneSignInForm,
  describePhoneSignInProblem,
  toLocalPhone,
} from './phone-sign-in-form';

function formWith(phone: string, password: string) {
  const form = createPhoneSignInForm();
  form.setValue({ phone, password });
  return form;
}

describe('phone sign-in form', () => {
  it('asks for both fields first', () => {
    expect(describePhoneSignInProblem(formWith('', 'secret'))).toBe('أدخل رقم الهاتف وكلمة المرور');
    expect(describePhoneSignInProblem(formWith('931234567', ''))).toBe(
      'أدخل رقم الهاتف وكلمة المرور',
    );
  });

  it('wants a Syrian mobile number: 9 digits after +963, starting with 9', () => {
    expect(describePhoneSignInProblem(formWith('93123', 'secret'))).toBe(
      'أدخل رقم هاتف صحيحاً من 9 أرقام يبدأ بـ 9',
    );
    expect(describePhoneSignInProblem(formWith('831234567', 'secret'))).toBe(
      'أدخل رقم هاتف صحيحاً من 9 أرقام يبدأ بـ 9',
    );
    expect(describePhoneSignInProblem(formWith('931234567', 'secret'))).toBeNull();
  });

  it('forgives the spaces and the leading 0 people often type', () => {
    expect(describePhoneSignInProblem(formWith('0931 234 567', 'secret'))).toBeNull();
    expect(toLocalPhone('0931 234 567')).toBe('0931234567');
  });

  it('sends the number the way merchant accounts store it: 0 then the 9 digits', () => {
    expect(toLocalPhone('931234567')).toBe('0931234567');
  });
});
